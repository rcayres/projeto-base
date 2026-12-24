import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {copyFileSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {sources, validatePath} from '../novo.mjs';

const root = realpathSync(resolve(import.meta.dirname, '../..'));
const cache = join(root, '.cache');
const read = file => readFileSync(file, 'utf8');
const json = file => JSON.parse(read(file));
const cli = (origin, dest, extra = []) => spawnSync(process.execPath, [
  join(origin,'scripts/novo.mjs'), '--nome', 'Viagens do Sul', '--id', 'viagens',
  '--group-id', 'br.com.exemplo', '--artifact-id', 'viagens-api', '--package', 'br.com.exemplo.viagens',
  '--porta-backend','8082','--porta-frontend','4202','--destino', dest, ...extra,
], {cwd: origin, encoding:'utf8'});

test('geração em diretórios com espaços, preservando o original', async t => {
  if (!existsSync(cache)) mkdirSync(cache);
  assert.equal(lstatSync(cache).isSymbolicLink(), false);
  const temp = mkdtempSync(join(cache, 'teste gerador '));
  t.after(() => {
    assert.equal(dirname(temp),cache);
    assert.equal(realpathSync(temp),temp);
    rmSync(temp, {recursive:true});
  });
  const template = join(temp, 'Template de teste');
  const dest = join(temp,'Projeto independente');
  const file = name => join(dest, name);
  const before = new Map();
  for (const path of [...sources, 'scripts/novo.mjs']) {
    const to = join(template,path);
    mkdirSync(dirname(to), {recursive:true});
    copyFileSync(join(root,path), to);
    before.set(path,read(to));
  }
  const excluded = ['.env', '.git/config', 'docs/backlog/HU-001.md', 'docs/reviews/HU-001.md',
    '.cache/session.xml', 'projeto-base-frontend/node_modules/dado', 'projeto-base-frontend/dist/dado',
    'projeto-base-service/target/dado', 'docs/overview/projeto.md', 'PROJECT_STATUS.md', 'CHANGELOG.md',
    'projeto-base-service/src/main/resources/application-local.yml'];
  for (const name of excluded) {
    const path = join(template,name);
    mkdirSync(dirname(path),{recursive:true});
    writeFileSync(path,'HISTORICO_FICTICIO');
  }
  await t.test('simula sem escrever', () => {
    const r = cli(template,dest,['--dry-run']);
    assert.equal(r.status,0,r.stderr);
    assert.equal(existsSync(dest),false);
  });
  await t.test('recusa pacote reservado pela JVM antes de criar o destino', () => {
    const result = spawnSync(process.execPath, [join(template,'scripts/novo.mjs'),
      '--nome','Exemplo','--id','exemplo','--group-id','br.com.exemplo',
      '--package','java.exemplo','--destino',dest], {cwd:template, encoding:'utf8'});
    assert.equal(result.status, 1);
    assert.match(result.stderr, /reservado pela JVM/);
    assert.equal(existsSync(dest),false);
  });
  await t.test('recusa sobreposição, opções inválidas e duplicadas', () => {
    assert.match(cli(template,join(template,'filho')).stderr,/sobreposto/);
    assert.match(cli(template,dest,['--versao','../0']).stderr,/Versão/);
    assert.match(cli(template,dest,['--id','outro']).stderr,/repetida/);
    assert.equal(existsSync(dest),false);
  });
  await t.test('recusa link intermediário com metadados simulados', () => {
    assert.throws(() => validatePath(dest, part => ({isSymbolicLink: () => part === temp})), /junção/);
  });
  await t.test('recusa junção física no destino', ctx => {
    const alias = join(temp,'atalho');
    try {
      symlinkSync(template,alias,process.platform === 'win32' ? 'junction' : 'dir');
    } catch (error) {
      if (error.code === 'EPERM') return ctx.skip('Ambiente impede criação de junções');
      throw error;
    }
    assert.match(cli(template,join(alias,'filho')).stderr,/junção/);
    assert.equal(existsSync(join(template,'filho')),false);
  });
  await t.test('gera fontes, scripts, configuração e contexto independentes', () => {
    const r = cli(template,dest,['--versao','0.2.1']);
    assert.equal(r.status,0,r.stderr);
    for (const name of excluded) {
      if (existsSync(file(name))) assert.doesNotMatch(read(file(name)),/HISTORICO_FICTICIO/);
    }
    for (const path of ['.git','.env','.cache','viagens-frontend/node_modules','viagens-frontend/dist','viagens-service/target',
      'projeto-base-service', 'projeto-base-frontend',
      'docs/reviews/HU-001.md', 'docs/backlog/HU-001.md']) assert.equal(existsSync(file(path)),false);
    const pom = read(file('viagens-service/pom.xml'));
    assert.match(pom,/<artifactId>viagens-api<\/artifactId>/);
    assert.match(pom,/<groupId>br.com.exemplo<\/groupId>/);
    assert.match(pom,/\.\.\/viagens-frontend\/dist\/viagens-frontend\/browser/);
    assert.match(pom,/<version>0.2.1<\/version>/);
    const properties = read(file('viagens-service/src/main/resources/application.properties'));
    assert.match(properties, /server.port=8082/);
    assert.match(properties, /spring.application.name=viagens-api/);
    const project = json(file('viagens-frontend/angular.json')).projects['viagens-frontend'].architect;
    assert.equal(project.serve.options.port,4202);
    assert.equal(project.test.options.buildTarget,'viagens-frontend:build:development');
    assert.equal(project.serve.options.buildTarget,'viagens-frontend:build:development');
    assert.equal(project.build.options.outputPath,'dist/viagens-frontend');
    assert.equal(json(file('viagens-frontend/proxy.json'))['/api/**'].target,'http://127.0.0.1:8082');
    assert.equal(json(file('viagens-frontend/package-lock.json')).packages[''].name,'viagens-frontend');
    assert.equal(json(file('viagens-frontend/package.json')).version,'0.2.1');
    assert.match(read(file('viagens-frontend/src/index.html')), /Viagens do Sul/);
    assert.match(read(file('AGENTS.md')), /produto independente Viagens do Sul/);
    for (const path of sources.filter(path => path.endsWith('.java'))) {
      const source = read(file(path.replace('projeto-base-service/', 'viagens-service/')
        .replace('br/com/rcayres/projetobase','br/com/exemplo/viagens')));
      assert.doesNotMatch(source,/br\.com\.rcayres\.projetobase/);
      assert.match(source,/package br\.com\.exemplo\.viagens/);
    }
    assert.ok(existsSync(file('scripts/ambiente.ps1')));
    assert.ok(existsSync(file('agentes/seguranca/AGENTS.md')));
    assert.ok(existsSync(file('docs/tecnica/contratos-api.md')));
    for (const [path, data] of before) assert.equal(read(join(template,path)),data);
  });
  await t.test('recusa destino existente sem sobrescrever', () => {
    assert.match(cli(template,dest).stderr,/já existe/);
    assert.equal(json(file('viagens-frontend/package.json')).version,'0.2.1');
  });
  await t.test('recusa segredo simulado ainda no planejamento', () => {
    writeFileSync(join(template,'AGENTS.md'), 'password=EXEMPLO_FICTICIO');
    const other = join(temp,'Outro');
    assert.match(cli(template,other).stderr,/sensível/);
    assert.equal(existsSync(other),false);
  });
});
