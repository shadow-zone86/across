import { defineStore } from 'pinia';
import { computed, ref, type ComputedRef } from 'vue';
import { getProjectById } from '../lib/helpers/getProjectById';
import type { Project } from './interfaces';
import { PROJECTS } from './projects';

const DEFAULT_PROJECT_ID = 'akkuyu';

export const useProjectStore = defineStore('project', () => {
  const selectedProjectId = ref<string>(DEFAULT_PROJECT_ID);
  const modalProjectId = ref<string | null>(null);

  const selectedProject: ComputedRef<Project> = computed<Project>(
    () => getProjectById(selectedProjectId.value) ?? PROJECTS[0]!,
  );

  const modalProject: ComputedRef<Project | null> = computed<Project | null>(() => (
    modalProjectId.value ? getProjectById(modalProjectId.value) ?? null : null
  ));

  function selectProject(id: string): void {
    if (getProjectById(id)) {
      selectedProjectId.value = id;
    }
  }

  function openProjectModal(id: string): void {
    if (getProjectById(id)) {
      selectedProjectId.value = id;
      modalProjectId.value = id;
    }
  }

  function closeProjectModal(): void {
    modalProjectId.value = null;
  }

  function focusProjectOnMap(id: string): void {
    if (getProjectById(id)) {
      selectedProjectId.value = id;
      modalProjectId.value = null;
    }
  }

  return {
    selectedProjectId,
    modalProjectId,
    selectedProject,
    modalProject,
    selectProject,
    openProjectModal,
    closeProjectModal,
    focusProjectOnMap,
  };
});
