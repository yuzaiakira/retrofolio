import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveCommand,completeCommand} from '../src/terminalCommands.js';
test('terminal returns only explicit simulated commands',()=>{
 assert.equal(resolveCommand('WHOAMI').text,'Akira Yuzai');
 assert.equal(resolveCommand('clear').type,'clear');
 assert.equal(resolveCommand('  ').type,'empty');
 assert.equal(resolveCommand('open works').path,'/works');
 assert.equal(resolveCommand('open unknown').type,'text');
 for(const command of ['constructor','__proto__','rm -rf /','<script>'])assert.equal(resolveCommand(command).text,'Unknown command. Type help.');
});

test('shell completes command names and explicit page destinations',()=>{
 assert.equal(completeCommand('who').value,'whoami');
 assert.equal(completeCommand('op').value,'open ');
 assert.equal(completeCommand('open wo').value,'open works');
 assert.deepEqual(completeCommand('unknown').matches,[]);
 assert.ok(completeCommand('p').matches.includes('projects'));
});
