<script setup>
/*--------------------------------------------------------------------------------------------------------------------*/

import {inject, computed, reactive} from 'vue';

/*--------------------------------------------------------------------------------------------------------------------*/
/* VARIABLES                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const addon = inject('addon');

/*--------------------------------------------------------------------------------------------------------------------*/

const configStore = addon.configStore();

/*--------------------------------------------------------------------------------------------------------------------*/

const state = reactive({
    serverId: configStore.globals.nyxJupyter.servers[0]?.id || '',
    reload: 0,
});

/*--------------------------------------------------------------------------------------------------------------------*/
/* COMPUTED                                                                                                           */
/*--------------------------------------------------------------------------------------------------------------------*/

const servers = computed(() => configStore.globals.nyxJupyter.servers);

const selectedServer = computed(() => servers.value.find((server) => server.id === state.serverId));

/*--------------------------------------------------------------------------------------------------------------------*/

const url = computed(() => {

    try
    {
        const url = new URL(selectedServer.value?.endpoint || '');

        if(['http:', 'https:'].includes(url.protocol) && !url.username && !url.password && !url.searchParams.has('token'))
        {
            if(selectedServer.value.token)
            {
                url.searchParams.set('token', selectedServer.value.token);
            }

            return url.href;
        }
    }
    catch
    {
        /* IGNORE */
    }

    return '';
});

/*--------------------------------------------------------------------------------------------------------------------*/
</script>

<template>

    <!-- *********************************************************************************************************** -->
    <!-- JUPYTER                                                                                                     -->
    <!-- *********************************************************************************************************** -->

    <iframe class="h-100 w-100" :src="url" :title="selectedServer.name || 'Jupyter'" referrerpolicy="no-referrer" :key="state.reload" v-if="url"></iframe>

    <!-- *********************************************************************************************************** -->

    <div class="h-100 w-100 d-flex flex-column align-items-center justify-content-center" v-else>
        <div class="text-center">
            <span class="spinner-grow" style="width: 2.5rem; height: 2.5rem;"></span>
            <br />
            <span v-if="!servers.length">Configure a Jupyter Server in Settings > Jupyter.</span>
            <span v-else-if="selectedServer">Configure a valid endpoint in Settings > Jupyter.</span>
            <span v-else>Select a Jupyter Server.</span>
        </div>
    </div>

    <!-- *********************************************************************************************************** -->
    <!-- BUTTONS                                                                                                     -->
    <!-- *********************************************************************************************************** -->

    <teleport to="#nyx_toolbar">

        <div class="input-group input-group-sm" style="min-width: 250px;">
            <select class="form-control form-control-sm" :disabled="!servers.length" v-model="state.serverId">
                <option :value="server.id" v-for="server in servers" :key="server.id">
                    {{ server.name || server.endpoint || 'Jupyter Server' }}
                </option>
            </select>
            <button class="btn-sm btn-outline theme-secondary" type="button" title="Reload" :disabled="!url" @click="state.reload++">
                <i class="bi bi-arrow-clockwise"></i>
            </button>
        </div>

    </teleport>

    <!-- *********************************************************************************************************** -->

</template>
