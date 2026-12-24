package br.com.rcayres.projetobase.architecture;

import br.com.rcayres.projetobase.Application;
import com.tngtech.archunit.core.domain.JavaClass;
import com.tngtech.archunit.core.domain.JavaClasses;
import com.tngtech.archunit.core.importer.ClassFileImporter;
import com.tngtech.archunit.lang.ArchRule;
import org.junit.jupiter.api.Test;
import org.springframework.web.bind.annotation.RestController;

import static com.tngtech.archunit.core.domain.JavaClass.Predicates.resideInAPackage;
import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.classes;
import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noClasses;
import static com.tngtech.archunit.library.dependencies.SlicesRuleDefinition.slices;
import static org.junit.jupiter.api.Assertions.*;

class HexagonalArchitectureTest {
    private static final String ROOT = Application.class.getPackageName();
    private static final String DOMAIN = ROOT + ".domain..";
    private static final String APP = ROOT + ".application..";
    private static final String IN = ROOT + ".application.port.in..";
    private static final String OUT = ROOT + ".application.port.out..";
    // O Maven usa target/<versão>/classes, fora dos padrões de exclusão de testes.
    private static final JavaClasses PRODUCTION = new ClassFileImporter()
            .importUrl(Application.class.getProtectionDomain().getCodeSource().getLocation());

    private static ArchRule coreBoundary(String... packages) {
        return classes().that().resideInAnyPackage(packages).should()
                .onlyDependOnClassesThat().resideInAnyPackage(
                        "java.lang..", "java.math..", "java.time..", "java.util..", DOMAIN, APP);
    }

    @Test
    void nucleoUsaSomenteJavaENucleo() {
        coreBoundary(DOMAIN, APP).check(PRODUCTION);
        noClasses().that().resideInAPackage(DOMAIN).should()
                .dependOnClassesThat().resideInAPackage(APP).check(PRODUCTION);
    }

    @Test
    void portasSaoContratosSemImplementacaoConcreta() {
        classes().that().resideInAnyPackage(IN, OUT).should().beInterfaces().check(PRODUCTION);
        noClasses().that().resideInAnyPackage(IN, OUT).should()
                .dependOnClassesThat().resideInAPackage("..application.service..").check(PRODUCTION);
    }

    @Test
    void controladoresInvocamPortasDeEntrada() {
        classes().that().areAnnotatedWith(RestController.class).should()
                .resideInAPackage("..adapter.in.rest.controller..").andShould()
                .dependOnClassesThat().resideInAPackage(IN).check(PRODUCTION);
        noClasses().that().resideInAPackage("..adapter.in..").should()
                .dependOnClassesThat().resideInAnyPackage(
                        OUT, "..application.service..", "..adapter.out..", ROOT + ".config..")
                .check(PRODUCTION);
    }

    @Test
    void adaptadoresDeSaidaImplementamPortasDoNucleo() {
        var adapters = PRODUCTION.stream()
                .filter(resideInAPackage(ROOT + ".adapter.out.."))
                .filter(type -> !type.isAnnotatedWith(jakarta.persistence.Entity.class))
                .filter(JavaClass::isTopLevelClass)
                .filter(type -> !type.isInterface() && !type.isRecord()
                        && !type.isEnum() && !type.getSimpleName().endsWith("Mapper"))
                .toList();
        assertFalse(adapters.isEmpty(), "Esperado adaptador de saída na aplicação de referência");
        for (var adapter : adapters) {
            assertTrue(adapter.getAllRawInterfaces().stream().anyMatch(resideInAPackage(OUT)),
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
