import test from 'node:test';
import assert from 'node:assert/strict';
import {validateConfig,themeCSS,githubUsername} from '../src/configSchema.js';
import demo from './fixtures/demo-config.js';
import custom from './fixtures/custom-config.js';
test('default and alternate configurations validate',()=>{assert.equal(validateConfig(demo),demo);assert.equal(validateConfig(custom),custom);assert.match(themeCSS(custom.themes),/data-theme=ocean.*--bg:#dbeafe/);assert.equal(githubUsername(custom.profile.github),'example-developer')});
test('reject unsafe or invalid configuration before build',()=>{const bad=structuredClone(demo);bad.themes[0].tokens.bg='red;display:none';assert.throws(()=>validateConfig(bad),/hex color/);const command=structuredClone(demo);command.terminal.customCommands.help='override';assert.throws(()=>validateConfig(command),/reserved/);const url=structuredClone(demo);url.profile.links=[{label:'bad',url:'javascript:alert(1)'}];assert.throws(()=>validateConfig(url),/HTTPS/)});
test('empty projects, articles and optional links are supported',()=>{const empty=structuredClone(custom);empty.profile.github='';empty.profile.links=[];empty.site.repository='';empty.site.githubActivity=false;empty.projects=[];empty.articles=[];assert.equal(validateConfig(empty),empty);assert.equal(githubUsername(''),'')});
