import test from 'node:test';
import assert from 'node:assert/strict';
import {projects,articles,profile} from '../src/content.js';
import {routeFromHash,filterProjects} from '../src/routes.js';
test('hash routes support project Pages and direct links',()=>{for(const [input,expected] of [['','/'],['#/','/'],['#/works/example','/works/example'],['#/journal/example/','/journal/example'],['#/works?q=rust','/works']])assert.equal(routeFromHash(input),expected)});
test('configured content has unique slugs and valid sections',()=>{for(const group of [projects,articles]){assert.equal(new Set(group.map(x=>x.slug)).size,group.length);for(const x of group){assert.match(x.slug,/^[a-z0-9-]+$/);assert.ok(Array.isArray(x.sections))}}assert.ok(profile.name)});
test('filters match technology and category',()=>{const sample=[{slug:'tool',title:'Utility',category:'Tools',summary:'Test project',stack:['Rust']}];assert.equal(filterProjects(projects,'All','').length,projects.length);assert.equal(filterProjects(sample,'Tools','rust')[0].slug,'tool');assert.equal(filterProjects(sample,'Web','rust').length,0)});
