import type { IConfig } from "regira_modules/vue/entities"
import Entity from "../data/Entity"

const api = "/users"

const config: IConfig = {
    id: Entity.name,
    key: "TenantUser",
    requires: [],
    isComplex: true,

    routePrefix: "users",
    baseQueryParams: {
        includes: [],
    },
    initialQuery: {},

    overviewTitle: "entities.users",
    detailsTitle: "entities.user",
    description: "entities.usersDescription",
    icon: "bi bi-people",

    defaultPageSize: 10,

    api, // the *Url settings default to it, searchUrl to api + "/search"
}

export default config
