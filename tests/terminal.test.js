import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveCommand,completeCommand} from '../src/terminalCommands.js';
import {profile,terminal} from '../src/content.js';
test('terminal returns only explicit simulated commands',()=>{
 assert.equal(resolveCommand('WHOAMI').text,profile.name);
 assert.equal(resolveCommand('clear').type,'clear');
 assert.equal(resolveCommand('  ').type,'empty');
 assert.equal(resolveCommand('open works').path,'/works');
 assert.equal(resolveCommand('open unknown').type,'text');
 for(const command of ['constructor','__proto__','rm -rf /','<script>'])assert.equal(resolveCommand(command).text,'Unknown command. Type help.');
});

test('shell completes command names and explicit page destinations',()=>{
 assert.ok(completeCommand('who').matches.includes('whoami'));
 assert.ok(completeCommand('op').matches.includes('open'));
 assert.equal(completeCommand('open wo').value,'open works');
 assert.deepEqual(completeCommand('!').matches,[]);
 assert.ok(completeCommand('p').matches.includes('projects'));
});

test('configured extra commands return plain text',()=>{for(const [name,text] of Object.entries(terminal.customCommands))assert.deepEqual(resolveCommand(name),{type:'text',text})});
