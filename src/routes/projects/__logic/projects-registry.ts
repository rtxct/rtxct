import type { Component } from 'svelte';
import type { i18n } from '#lib/i18n.svelte.ts';
import Project1 from '../__components/project-1/project-1.svelte';
import Project2 from '../__components/project-2/project-2.svelte';
import Project3 from '../__components/project-3/project-3.svelte';
import Project4 from '../__components/project-4/project-4.svelte';
import Project5 from '../__components/project-5/project-5.svelte';
import Project6 from '../__components/project-6/project-6.svelte';
import Project7 from '../__components/project-7/project-7.svelte';
import Project8 from '../__components/project-8/project-8.svelte';
import Project9 from '../__components/project-9/project-9.svelte';

export type ProjectId = keyof typeof i18n.t.projects.items;

export interface ProjectEntry {
	id: ProjectId;
	component: Component;
}

export const projectEntries: readonly ProjectEntry[] = [
	{ id: 'project1', component: Project1 },
	{ id: 'project2', component: Project2 },
	{ id: 'project3', component: Project3 },
	{ id: 'project4', component: Project4 },
	{ id: 'project5', component: Project5 },
	{ id: 'project6', component: Project6 },
	{ id: 'project7', component: Project7 },
	{ id: 'project8', component: Project8 },
	{ id: 'project9', component: Project9 }
];
