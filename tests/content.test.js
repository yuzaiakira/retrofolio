import test from 'node:test';
import assert from 'node:assert/strict';
import {projects,articles,profile} from '../src/content.js';
import {routeFromHash,filterProjects} from '../src/routes.js';
test('hash routes support project Pages and direct links',()=>{for(const [input,expected] of [['','/'],['#/','/'],['#/works/retrofolio','/works/retrofolio'],['#/journal/static-sites/','/journal/static-sites'],['#/works?q=rust','/works']])assert.equal(routeFromHash(input),expected)});
test('unique slugs and public links',()=>{for(const group of [projects,articles]){assert.equal(new Set(group.map(x=>x.slug)).size,group.length);for(const x of group){assert.match(x.slug,/^[a-z0-9-]+$/);assert.ok(x.sections.length>0)}}for(const p of projects)assert.ok(p.url.startsWith(profile.github+'/'))});
test('filters match technology and category',()=>{assert.equal(filterProjects(projects,'All','').length,projects.length);assert.equal(filterProjects(projects,'Tools','rust')[0].slug,'kourosh-py');assert.equal(filterProjects(projects,'Web','not-a-project').length,0)});
