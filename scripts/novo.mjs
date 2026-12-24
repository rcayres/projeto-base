import { lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { basename, dirname, isAbsolute, join, parse, relative, resolve, sep } from 'node:path';
import { parseArgs } from 'node:util';

const root = realpathSync(resolve(import.meta.dirname, '..'));
const sourcePackage = 'br.com.rcayres.projetobase';
const service = 'projeto-base-service';
const web = 'projeto-base-frontend';
const sourceFolder = sourcePackage.replaceAll('.', '/');
const roles = ['cliente', 'analista_negocio', 'arquiteto', 'desenvolvedor',
  'analista_testes', 'revisor_tecnico', 'devops', 'seguranca'];
const models = ['historia', 'epico', 'defeito', 'demanda-tecnica', 'requisito-nao-funcional',
  'impacto', 'adr', 'plano-execucao', 'testes', 'implementacao', 'revisao-codigo',
  'review', 'release-notes', 'implantacao'];

// Só arquivos do modelo revisados entram no produto. Nunca percorra a árvore do usuário.
export const sources = [
  '.gitignore', 'AGENTS.md', 'Iniciar-Projeto.cmd',
  ...[service, web, 'scripts'].map(dir => dir + '/AGENTS.md'),
  ...roles.map(role => 'agentes/' + role + '/AGENTS.md'),
  ...models.map(model => 'modelos/' + model + '.md'),
  ...['ambiente', 'diagnostico', 'build', 'local', 'smoke'].map(name => 'scripts/' + name + '.ps1'),
  'docs/backlog/README.md',
  service + '/pom.xml',
  ...['Application', 'config/SaudacaoConfig', 'domain/model/Saudacao',
    'domain/exception/SaudacaoNaoEncontradaException',
    'application/port/in/ConsultarSaudacaoUseCase', 'application/port/out/SaudacaoRepositoryPort',
    'application/service/SaudacaoService', 'adapter/in/rest/controller/SaudacaoController',
    'adapter/in/rest/dto/SaudacaoResponse', 'adapter/in/rest/exception/GlobalExceptionHandler',
    'adapter/in/rest/filter/CorrelationIdFilter', 'adapter/out/persistence/entity/SaudacaoEntity',
    'adapter/out/persistence/repository/SaudacaoJpaRepository',
    'adapter/out/persistence/mapper/SaudacaoMapper', 'adapter/out/persistence/SaudacaoPersistenceAdapter',
    'security/package-info', 'helpers/package-info'
  ].map(name => service + '/src/main/java/' + sourceFolder + '/' + name + '.java'),
  ...['architecture/HexagonalArchitectureTest', 'adapter/in/rest/controller/SaudacaoHttpTest',
    'application/service/SaudacaoServiceTest', 'adapter/out/persistence/mapper/SaudacaoMapperTest'
  ].map(name => service + '/src/test/java/' + sourceFolder + '/' + name + '.java'),
  ...['angular.json', 'package.json', 'package-lock.json', 'proxy.json',
    'tsconfig.app.json', 'tsconfig.json', 'tsconfig.spec.json', 'src/index.html',
    'src/main.ts', 'src/styles.scss', 'src/app/saudacao/saudacao.ts',
    'src/app/saudacao/saudacao.spec.ts', 'src/app/saudacao/saudacao.html',
    'src/app/saudacao/saudacao.scss', 'src/app/saudacao/models/saudacao.model.ts',
    'src/app/saudacao/services/saudacao.service.ts',
    'src/app/saudacao/services/saudacao.service.spec.ts'].map(name => web + '/' + name),
];

function requireValid(condition, message) {
  if (!condition) throw new Error(message);
}

export function validatePath(path, stat = lstatSync) {
  let current = parse(path).root;
  for (const part of path.slice(current.length).split(sep).filter(Boolean)) {
    current = join(current, part);
    const entry = stat(current);
    requireValid(!entry.isSymbolicLink(), 'Link ou junção recusado no caminho.');
  }
}

function childOf(parent, path) {
  const rel = relative(parent, path);
  return rel !== '..' && !rel.startsWith('..' + sep) && !isAbsolute(rel);
}

const reserved = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i;
const javaKeywords = new Set(('abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while true false null').split(' '));

function options(args) {
  const keys = ['nome', 'id', 'group-id', 'artifact-id', 'package', 'destino',
    'versao', 'porta-backend', 'porta-frontend'];
  const specs = Object.fromEntries(keys.map(key => [key, {type: 'string'}]));
  const {values, tokens} = parseArgs({args, tokens: true,
    options: {...specs, 'dry-run': {type: 'boolean'}}});
  requireValid(tokens.length === Object.keys(values).length, 'Opção repetida.');
  const {nome, id, destino, versao = '0.1.0', 'group-id': group,
    'artifact-id': artifact = id + '-service', package: pkg = group,
    'porta-backend': backend = '8080', 'porta-frontend': frontend = '4200'} = values;
  requireValid(nome && /^[\p{L}\p{N}][\p{L}\p{N} .()-]{0,79}$/u.test(nome) &&
    nome.trim() === nome, 'Nome de exibição inválido.');
  for (const name of [id, artifact]) {
    requireValid(name && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name) && name.length <= 64 &&
      !reserved.test(name) && !['node-modules', 'node_modules', 'favicon'].includes(name),
      'Identificador técnico inválido.');
  }
  for (const path of [group, pkg]) {
    requireValid(path && /^[a-z][a-z0-9]*(?:\.[a-z][a-z0-9]*)+$/.test(path) &&
      path.split('.').every(part => !javaKeywords.has(part) && !reserved.test(part)),
      'Group ID ou pacote Java inválido.');
  }
  requireValid(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(versao), 'Versão inválida.');
  requireValid(!pkg.startsWith('java.'), 'Pacote reservado pela JVM: java.*');
  for (const port of [backend, frontend]) {
    requireValid(/^[1-9]\d{3,4}$/.test(port) && +port >= 1024 && +port <= 65535, 'Porta inválida.');
  }
  requireValid(backend !== frontend, 'Portas devem ser distintas.');
  requireValid(destino && !destino.split(/[\\/]/).includes('..') &&
    !/^(?:[\\/]{2}|[A-Za-z]:[^\\/])/.test(destino), 'Destino local inválido.');
  const target = resolve(destino);
  requireValid(!reserved.test(basename(target)) && !/[<>:"|?*\x00-\x1f]|[. ]$/.test(basename(target)),
    'Nome de diretório inválido.');
  validatePath(dirname(target));
  const dest = join(realpathSync(dirname(target)), basename(target));
  requireValid(!childOf(root, dest) && !childOf(dest, root), 'Destino sobreposto à origem.');
  requireValid(!lstatSync(dest, {throwIfNoEntry:false}), 'Destino já existe.');
  return {nome, id, dest, versao, group, artifact, pkg, backend, frontend, dry: values['dry-run'],
    service: id + '-service', web: id + '-frontend'};
}

function load(file) {
  const path = join(root, file);
  validatePath(path);
  const stat = lstatSync(path);
  requireValid(stat.isFile() && stat.nlink === 1 && childOf(root, realpathSync(path)),
    'Origem não regular ou com vínculo externo: ' + file);
  const data = readFileSync(path, 'utf8').replace(/^\uFEFF/, '');
  const sensitive = /-----BEGIN [^-]*PRIVATE KEY-----|https?:\/\/[^\s/]+@|(?<!\/)(?:password|secret|api[_-]?key|token)["']?\s*[:=]\s*["']?[^\s$"']{5}|[A-Za-z]:[\\/]Users[\\/]/i;
  requireValid(!sensitive.test(data), 'Revise o conteúdo sensível em ' + file);
  return data;
}

function transform(file, body, o) {
  if (file === service + '/pom.xml') {
    const coordinates = /(<\/parent>\s*<groupId>)br\.com\.rcayres(<\/groupId>\s*<artifactId>)projeto-base-service(<\/artifactId>\s*<version>)[^<]+/;
    requireValid(coordinates.test(body) && body.includes('../' + web + '/dist/' + web + '/browser'),
      'POM incompatível com o modelo.');
    return body.replace(coordinates, (_, a, b, c) => a + o.group + b + o.artifact + c + o.versao)
      .replaceAll('../' + web + '/dist/' + web + '/browser', '../' + o.web + '/dist/' + o.web + '/browser');
  }
  if (file.endsWith('.json')) {
    const json = JSON.parse(body);
    if (file === web + '/angular.json') {
      const project = json.projects[web];
      project.architect.build.options.outputPath = 'dist/' + o.web;
      project.architect.serve.options.port = Number(o.frontend);
      for (const key of ['serve', 'test']) {
        const cfg = project.architect[key].options;
        cfg.buildTarget = cfg.buildTarget.replace(web + ':', o.web + ':');
      }
      json.projects = {[o.web]: project};
    } else if (file === web + '/proxy.json') {
      json['/api/**'].target = 'http://127.0.0.1:' + o.backend;
    } else if (file === web + '/package.json' || file === web + '/package-lock.json') {
      const meta = {name: o.web, version: o.versao};
      Object.assign(json, meta);
      if (json.packages) {
        Object.assign(json.packages[''], meta);
        for (const entry of Object.values(json.packages)) {
          requireValid(!entry.resolved || entry.resolved.startsWith('https://registry.npmjs.org/'),
            'Lockfile contém resolução externa ao registro público.');
        }
      }
    }
    return JSON.stringify(json, null, 2) + '\n';
  }
  if (file.endsWith('.java')) return body.replaceAll(sourcePackage, o.pkg);
  if (file.endsWith('.html')) return body.replaceAll('projeto-base', o.nome);
  if (file.endsWith('.ps1') || file.endsWith('.cmd')) {
    return body.replaceAll(service, o.service).replaceAll(web, o.web);
  }
  if (file.endsWith('.md') || file.startsWith(web + '/src/')) {
    if (file === 'AGENTS.md') {
      body = body.replace('Este repositório dá origem a produtos independentes.',
        'Este repositório contém o produto independente ' + o.nome + '.');
    }
    return body.replaceAll(service, o.service).replaceAll(web, o.web)
      .replaceAll('`backend/', '`' + o.service + '/').replaceAll('`frontend/', '`' + o.web + '/')
      .replaceAll(sourcePackage, o.pkg).replaceAll('Projeto Base', o.nome)
      .replaceAll('PROJETO BASE', o.nome.toUpperCase());
  }
  return body;
}

function assemble(o) {
  const result = new Map();
  for (const file of sources) {
    const path = file.replace(service + '/', o.service + '/').replace(web + '/', o.web + '/')
      .replace('/java/' + sourceFolder + '/', '/java/' + o.pkg.replaceAll('.', '/') + '/');
    result.set(path, transform(file, load(file), o));
  }
  const document = (file, ...lines) => result.set(file, lines.join('\n\n') + '\n');
  document('README.md', '# ' + o.nome, 'Consulte AGENTS.md, PROJECT_STATUS.md e docs/overview/projeto.md.',
    'No PowerShell 7, após autorização para instalar as dependências e iniciar a aplicação, use ./scripts/local.ps1. Para executar o JAR já gerado use ./Iniciar-Projeto.cmd.',
    'Consulte docs/tecnica/operacao.md para as portas e verificações.');
  document('PROJECT_STATUS.md', '# ' + o.nome, 'Versão inicial ' + o.versao + '. Projeto gerado sem build ou homologação.',
    'Atualização em ' + new Date().toISOString().slice(0,10) + ' (UTC). Responsável pela retomada: Orquestrador.',
    'Sem demanda ativa ou aprovações herdadas. Próximo passo: confirmar o contexto e levantar o backlog com o usuário.');
  document('CHANGELOG.md', '# Histórico de versões', 'Nenhuma versão publicada.');
  document('docs/overview/projeto.md', '# ' + o.nome, 'Identificador técnico ' + o.id + '. Maven ' + o.group + ':' + o.artifact + '. Pacote ' + o.pkg + '.',
    'Cliente, objetivo, público, valor, escopo, restrições e integrações a definir. A saudação é somente um exemplo técnico.');
  for (const dir of ['testes', 'implementacoes', 'reviews']) {
    document('docs/' + dir + '/README.md', '# ' + dir, 'Sem registros iniciais. Use os modelos e as regras de AGENTS.md.');
  }
  document('docs/tecnica/operacao.md', '# Operação local', 'PowerShell 7, JDK 27, Maven, Node 24.15+ na linha 24 e npm.',
    'Build com ./scripts/build.ps1. Aplicação com ./scripts/local.ps1 -SemBuild -Porta ' + o.backend + '.',
    'Smoke com ./scripts/smoke.ps1 -BaseUrl http://127.0.0.1:' + o.backend + '. Confirme a tela no navegador.',
    'Para desenvolvimento isolado execute npm.cmd start na pasta ' + o.web + ' após instalar as dependências. Porta ' + o.frontend + '.',
    'Antes de iniciar, consulte ambiente.md para provisionar o banco de forma independente.');
  document('docs/tecnica/arquitetura.md', '# Arquitetura', 'Angular standalone e Spring Boot. Núcleo Java independente, portas de entrada e saída, adaptadores e composição via config.',
    'Organize cada domínio abaixo de ' + o.pkg + '. A API GET /api/saudacao é demonstrativa.');
  document('docs/tecnica/adr/README.md', '# Decisões', 'Use modelos/adr.md. Sem decisões específicas do produto registradas.');
  document('docs/tecnica/seguranca.md', '# Segurança', 'Use apenas loopback no desenvolvimento. Não registre segredos ou dados pessoais. Avalie autenticação, TLS, exposição de monitoramento e gestão de segredos antes da publicação.');
  document('docs/tecnica/contratos-api.md', '# API inicial', 'GET /api/saudacao/1 consulta a chave 1 e devolve id e descricao. GET /api/saudacao mantém o campo mensagem. GET /actuator/health informa a saúde.');
  document('docs/tecnica/infraestrutura.md', '# Infraestrutura', 'JAR integrado no loopback da porta ' + o.backend + '. Desenvolvimento Angular na porta ' + o.frontend + '. PostgreSQL externo ao pacote. Consulte ambiente.md.');
  document('docs/tecnica/ambiente.md', '# Ambiente', 'Use ./scripts/diagnostico.ps1 antes de compilar. Consulte operacao.md e confirme permissões para dependências.',
    'O perfil local exige PostgreSQL provisionado separadamente para este produto. Configure DB_URL (JDBC PostgreSQL), DB_SCHEMA, DB_USER e DB_PASSWORD na sessão exclusiva de execução. Não versione credenciais nem reutilize o schema de outro produto.',
    'O usuário da aplicação deve ter acesso de leitura à tabela tb_saudacao, com chave primária id, coluna ds_saudacao e uma descrição não vazia no registro 1. O gerador não cria nem popula tabelas. Não há migration automática.');
  const resources = o.service + '/src/main/resources/';
  result.set(resources + 'application.properties',
    'spring.application.name=' + o.artifact + '\nserver.address=127.0.0.1\nserver.port=' + o.backend + '\n');
  result.set(resources + 'application-local.properties', [
    'spring.datasource.url=${DB_URL}',
    'spring.datasource.username=${DB_USER}',
    'spring.datasource.password=${DB_PASSWORD}',
    'spring.jpa.properties.hibernate.default_schema=${DB_SCHEMA}',
    'spring.jpa.hibernate.ddl-auto=validate',
    'spring.jpa.open-in-view=false',
    'spring.sql.init.mode=never',
    'spring.flyway.enabled=false',
    ''
  ].join('\n'));
  return result;
}

function run() {
  const o = options(process.argv.slice(2));
  const files = assemble(o);
  if (!o.dry) {
    // A criação exclusiva reserva o destino. Em erro não apagar nada que terceiros possam ter criado.
    mkdirSync(o.dest);
    for (const [file, data] of files) {
      const path = join(o.dest, file);
      let parent = o.dest;
      validatePath(parent);
      for (const dir of file.split('/').slice(0, -1)) {
        parent = join(parent, dir);
        if (!lstatSync(parent, {throwIfNoEntry:false})) mkdirSync(parent);
        validatePath(parent);
      }
      writeFileSync(path, data, {flag: 'wx'});
    }
  }
  console.log((o.dry ? 'Simulação' : 'Projeto criado') + ' — ' + o.dest + ' (' + files.size + ' arquivos)');
  for (const file of files.keys()) console.log(file);
}

if (import.meta.main) {
  try { run(); }
  catch (error) {
    console.error('Geração interrompida. ' + error.message);
    process.exitCode = 1;
  }
}
