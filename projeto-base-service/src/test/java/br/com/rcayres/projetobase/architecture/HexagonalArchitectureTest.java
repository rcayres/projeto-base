package br.com.rcayres.projetobase.architecture;

import br.com.rcayres.projetobase.Application;
import com.tngtech.archunit.core.domain.JavaClass;
import com.tngtech.archunit.core.domain.JavaClasses;
import com.tngtech.archunit.core.importer.ClassFileImporter;
import com.tngtech.archunit.lang.ArchRule;
import org.junit.jupiter.api.Test;
import org.springframework.web.bind.annotation.RestController;

import static com.tngtech.archunit.core.domain.JavaClass.Predicates.resideInAPackage;
import static com.tngtech.archunit.core.domain.JavaClass.Predicates.assignableTo;
import static com.tngtech.archunit.core.domain.JavaClass.Predicates.simpleNameEndingWith;
import static com.tngtech.archunit.core.domain.JavaClass.Predicates.resideInAnyPackage;
import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.classes;
import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noClasses;
import static com.tngtech.archunit.library.dependencies.SlicesRuleDefinition.slices;
import static org.junit.jupiter.api.Assertions.*;

class HexagonalArchitectureTest {
    private static final String ROOT = Application.class.getPackageName();
    private static final String DOMAIN = ROOT + ".model..";
    private static final String APP = ROOT + ".service..";
    private static final String PORT = ROOT + ".port..";
    private static final String EXCEPTION = ROOT + ".exception..";
    // O Maven usa target/<versão>/classes, fora dos padrões de exclusão de testes.
    private static final JavaClasses PRODUCTION = new ClassFileImporter()
            .importUrl(Application.class.getProtectionDomain().getCodeSource().getLocation());

    private static ArchRule coreBoundary(String... packages) {
        var exceptions = resideInAPackage(EXCEPTION).and(assignableTo(Throwable.class));
        return classes().that(resideInAnyPackage(packages).or(exceptions)).should()
                .onlyDependOnClassesThat(resideInAnyPackage(
                        "java.lang..", "java.math..", "java.time..", "java.util..", DOMAIN, APP, PORT)
                        .or(exceptions));
    }

    @Test
    void nucleoUsaSomenteJavaENucleo() {
        coreBoundary(DOMAIN, APP, PORT).check(PRODUCTION);
        noClasses().that(resideInAPackage(DOMAIN).or(
                resideInAPackage(EXCEPTION).and(assignableTo(Throwable.class)))).should()
                .dependOnClassesThat().resideInAnyPackage(APP, PORT).check(PRODUCTION);
    }

    @Test
    void portasSaoContratosSemImplementacaoConcreta() {
        classes().that().resideInAPackage(PORT).should().beInterfaces()
                .andShould().haveNameMatching(".*[.][^.]+Port(In|Out)").check(PRODUCTION);
        noClasses().that().resideInAPackage(PORT).should()
                .dependOnClassesThat().resideInAPackage(APP).check(PRODUCTION);
        classes().that().resideInAPackage(ROOT + ".dto..").should()
                .haveNameMatching(".*[.][^.]+(Request|Response)").check(PRODUCTION);
    }

    @Test
    void controladoresInvocamPortasDeEntrada() {
        String controller = ROOT + ".controller..";
        classes().that().areAnnotatedWith(RestController.class).should()
                .resideInAPackage(controller).andShould()
                .dependOnClassesThat(resideInAPackage(PORT).and(simpleNameEndingWith("PortIn")))
                .check(PRODUCTION);
        noClasses().that().resideInAnyPackage(controller, ROOT + ".dto..", EXCEPTION, ROOT + ".filter..")
                .should().dependOnClassesThat(resideInAnyPackage(APP, ROOT + ".repository..",
                        ROOT + ".entity..", ROOT + ".mapper..", ROOT + ".config..")
                        .or(resideInAPackage(PORT).and(simpleNameEndingWith("PortOut"))))
                .check(PRODUCTION);
    }

    @Test
    void adaptadoresDeSaidaImplementamPortasDoNucleo() {
        var adapters = PRODUCTION.stream()
                .filter(resideInAPackage(ROOT + ".repository.."))
                .filter(type -> type.isTopLevelClass())
                .filter(type -> !type.isInterface())
                .toList();
        assertFalse(adapters.isEmpty(), "Esperado adaptador de saída na aplicação de referência");
        for (var adapter : adapters) {
            assertTrue(adapter.getAllRawInterfaces().stream().anyMatch(
                    resideInAPackage(PORT).and(simpleNameEndingWith("PortOut"))),
                    () -> adapter.getName() + " precisa implementar uma porta de saída");
        }
    }

    @Test
    void funcionalidadesSemCiclos() {
        slices().matching(ROOT + ".(*)..").should().beFreeOfCycles().check(PRODUCTION);
    }

    // Esta classe existe só no classpath de testes e prova que a regra detecta uma violação.
    private record ExemploInvalido(RestController dependenciaSpring) {}

    @Test
    void detectaDependenciaDeFramework() {
        var exemplo = new ClassFileImporter().importClasses(ExemploInvalido.class);
        var resultado = coreBoundary(getClass().getPackageName()).evaluate(exemplo);
        assertTrue(resultado.hasViolation());
        assertTrue(resultado.getFailureReport().toString().contains(RestController.class.getName()));
    }
}
