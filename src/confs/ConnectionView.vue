<script setup>
/*--------------------------------------------------------------------------------------------------------------------*/

import {ref, inject, computed, nextTick} from 'vue';

/*--------------------------------------------------------------------------------------------------------------------*/
/* VARIABLES                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const addon = inject('addon');
const dialog = inject('dialog');

/*--------------------------------------------------------------------------------------------------------------------*/

const configStore = addon.configStore();

/*--------------------------------------------------------------------------------------------------------------------*/

const selectedServerId = ref('');

/*--------------------------------------------------------------------------------------------------------------------*/
/* COMPUTED                                                                                                           */
/*--------------------------------------------------------------------------------------------------------------------*/

const servers = computed(() => configStore.globals.nyxJupyter.servers);

/*--------------------------------------------------------------------------------------------------------------------*/

const selectedServer = computed(() => servers.value.find(server => server.id === selectedServerId.value));

/*--------------------------------------------------------------------------------------------------------------------*/
/* FUNCTIONS                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const isValidEndpoint = (endpoint) => {

    try
    {
        const url = new URL(endpoint);

        return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password && !url.searchParams.has('token');
    }
    catch
    {
        return false;
    }
};

/*--------------------------------------------------------------------------------------------------------------------*/

const addServer = () => {

    /*----------------------------------------------------------------------------------------------------------------*/

    const id = addon.newId();

    /*----------------------------------------------------------------------------------------------------------------*/

    servers.value.push({
        id: id,
        name: '',
        endpoint: '',
        token: '',
    });

    /*----------------------------------------------------------------------------------------------------------------*/

  nextTick().then(() => nextTick()).then(() => {

      document.querySelector('.nyx-jupyter-server-' + CSS.escape(id))?.click();
  });

    /*----------------------------------------------------------------------------------------------------------------*/
};

/*--------------------------------------------------------------------------------------------------------------------*/

const removeServer = () => {

    dialog.confirm('Remove this Jupyter Server from the configuration?', 'Removing Jupyter Server', {icon: 'warning'}).then((confirmed) => {

        if(confirmed)
        {
            configStore.globals.nyxJupyter.servers = servers.value.filter((item) => item.id !== selectedServer.value.id);
        }
    });
};

/*--------------------------------------------------------------------------------------------------------------------*/
</script>

<template>

    <nav-tabs>

        <!-- ******************************************************************************************************* -->
        <!-- BUTTONS                                                                                                 -->
        <!-- ******************************************************************************************************* -->

        <template #button>

            <div class="d-flex flex-wrap gap-2">
                <button class="btn-sm btn-solid theme-primary" type="button" @click="addServer()">
                    <i class="bi bi-plus-lg"></i> Add new server
                </button>

                <button class="btn-sm btn-solid theme-danger" type="button" :disabled="!selectedServer" @click="removeServer()">
                    <i class="bi bi-trash"></i> Delete this server
                </button>
            </div>

        </template>

        <!-- ******************************************************************************************************* -->
        <!-- SERVERS                                                                                                 -->
        <!-- ******************************************************************************************************* -->

        <tab-pane :rank="index" :title="server.name || 'New server'" :tab-class="'nyx-jupyter-server-' + server.id"
            v-for="(server, index) in servers" :key="server.id" @shown="selectedServerId = server.id"
        >

            <div class="col-12 lg:col-6 mx-auto">

                <div class="card shadow-sm">
                    <div class="card-header d-block">Connection</div>
                    <div class="card-body">

                        <!-- *************************************************************************************** -->
                        <!-- NAME                                                                                    -->
                        <!-- *************************************************************************************** -->

                        <div class="form-field">
                            <label class="form-label" :for="'name-' + server.id">Name</label>
                            <input class="form-control form-control-sm" type="text" placeholder="Name" :id="'name-' + server.id" v-model="server.name" />
                        </div>

                        <!-- *************************************************************************************** -->
                        <!-- ENDPOINT                                                                                -->
                        <!-- *************************************************************************************** -->

                        <div class="form-field">
                            <label class="form-label" :for="'endpoint-' + server.id">Endpoint</label>
                            <input class="form-control form-control-sm" type="url" placeholder="https://jupyter.example.org/lab" autocomplete="url"
                                :class="{'is-invalid': server.endpoint && !isValidEndpoint(server.endpoint)}" :id="'endpoint-' + server.id" v-model.trim="server.endpoint"
                            />
                            <div class="invalid-feedback">Enter an HTTP(S) URL without credentials or a token.</div>
                        </div>

                        <!-- *************************************************************************************** -->
                        <!-- TOKEN                                                                                   -->
                        <!-- *************************************************************************************** -->

                        <div class="form-field">
                            <label class="form-label" :for="'token-' + server.id">Token<sup class="fg-secondary">opt</sup></label>
                            <input class="form-control form-control-sm" type="password" placeholder="Token" autocomplete="current-password" v-password-toggle :id="'token-' + server.id" v-model.trim="server.token" />
                        </div>

                        <!-- *************************************************************************************** -->

                    </div>
                </div>

            </div>

        </tab-pane>

        <!-- ******************************************************************************************************* -->

    </nav-tabs>

    <!-- *********************************************************************************************************** -->

    <div class="text-center text-muted" v-if="!servers.length">No Jupyter Server configured.</div>

    <!-- *********************************************************************************************************** -->

</template>
