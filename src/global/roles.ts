const AUTH_GROUP = {
  SystemAdmin: "system_admin",
  Admin: "admin",
  Editor: "editor",
  Viewer: "viewer",
  Moderator: "moderator",
  SuperAdmin: "super_admin",
};

const ALL_ACCESS = Object.values(AUTH_GROUP);

const ACCESS = {
  PUBLIC: ALL_ACCESS,
  SYSADMIN: [AUTH_GROUP.SystemAdmin, AUTH_GROUP.SuperAdmin],
  SUPADMIN: [AUTH_GROUP.SuperAdmin],
  ADMIN: [AUTH_GROUP.SystemAdmin, AUTH_GROUP.Admin, AUTH_GROUP.SuperAdmin],
  ACCOUNT: [AUTH_GROUP.SystemAdmin, AUTH_GROUP.Admin, AUTH_GROUP.SuperAdmin],
  ANALYTICS: ALL_ACCESS,
  IMPORT_LEAD: [
    AUTH_GROUP.SystemAdmin,
    AUTH_GROUP.Admin,
    AUTH_GROUP.Editor,
    AUTH_GROUP.Moderator,
    AUTH_GROUP.SuperAdmin,
  ],
};

export default ACCESS;
