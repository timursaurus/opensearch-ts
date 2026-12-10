/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

/*
 * This file was generated from the OpenSearch API Spec. Do NOT edit it
 * manually. If you want to make changes, either update the spec or
 * modify the API generator.
 */

"use strict";

/** @namespace API-Security */

// All operation modules are required once at module load time (not per
// instance) to avoid paying `require()` resolution cost on every Client
// construction.
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import authinfoFn from "./authinfo.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import authtokenFn from "./authtoken.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import changePasswordFn from "./changePassword.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import configUpgradeCheckFn from "./configUpgradeCheck.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import configUpgradePerformFn from "./configUpgradePerform.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createActionGroupFn from "./createActionGroup.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createAllowlistFn from "./createAllowlist.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createRoleFn from "./createRole.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createRoleMappingFn from "./createRoleMapping.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createTenantFn from "./createTenant.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createUpdateTenancyConfigFn from "./createUpdateTenancyConfig.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createUserFn from "./createUser.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createUserLegacyFn from "./createUserLegacy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteActionGroupFn from "./deleteActionGroup.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteDistinguishedNameFn from "./deleteDistinguishedName.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteRoleFn from "./deleteRole.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteRoleMappingFn from "./deleteRoleMapping.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteTenantFn from "./deleteTenant.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteUserFn from "./deleteUser.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteUserLegacyFn from "./deleteUserLegacy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import flushCacheFn from "./flushCache.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import generateOboTokenFn from "./generateOboToken.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import generateUserTokenFn from "./generateUserToken.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import generateUserTokenLegacyFn from "./generateUserTokenLegacy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getAccountDetailsFn from "./getAccountDetails.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getActionGroupFn from "./getActionGroup.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getActionGroupsFn from "./getActionGroups.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getAllCertificatesFn from "./getAllCertificates.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getAllowlistFn from "./getAllowlist.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getAuditConfigurationFn from "./getAuditConfiguration.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getCertificatesFn from "./getCertificates.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getConfigurationFn from "./getConfiguration.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getDashboardsInfoFn from "./getDashboardsInfo.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getDistinguishedNameFn from "./getDistinguishedName.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getDistinguishedNamesFn from "./getDistinguishedNames.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getNodeCertificatesFn from "./getNodeCertificates.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getPermissionsInfoFn from "./getPermissionsInfo.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getRoleFn from "./getRole.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getRoleMappingFn from "./getRoleMapping.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getRoleMappingsFn from "./getRoleMappings.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getRolesFn from "./getRoles.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getSslinfoFn from "./getSslinfo.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getTenancyConfigFn from "./getTenancyConfig.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getTenantFn from "./getTenant.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getTenantsFn from "./getTenants.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getUserFn from "./getUser.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getUserLegacyFn from "./getUserLegacy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getUsersFn from "./getUsers.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getUsersLegacyFn from "./getUsersLegacy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import healthFn from "./health.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import migrateFn from "./migrate.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchActionGroupFn from "./patchActionGroup.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchActionGroupsFn from "./patchActionGroups.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchAllowlistFn from "./patchAllowlist.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchAuditConfigurationFn from "./patchAuditConfiguration.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchConfigurationFn from "./patchConfiguration.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchDistinguishedNameFn from "./patchDistinguishedName.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchDistinguishedNamesFn from "./patchDistinguishedNames.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchRoleFn from "./patchRole.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchRoleMappingFn from "./patchRoleMapping.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchRoleMappingsFn from "./patchRoleMappings.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchRolesFn from "./patchRoles.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchTenantFn from "./patchTenant.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchTenantsFn from "./patchTenants.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchUserFn from "./patchUser.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchUsersFn from "./patchUsers.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import postDashboardsInfoFn from "./postDashboardsInfo.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import reloadHttpCertificatesFn from "./reloadHttpCertificates.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import reloadTransportCertificatesFn from "./reloadTransportCertificates.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import tenantInfoFn from "./tenantInfo.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import updateAuditConfigurationFn from "./updateAuditConfiguration.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import updateConfigurationFn from "./updateConfiguration.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import updateDistinguishedNameFn from "./updateDistinguishedName.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import validateFn from "./validate.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import whoAmIFn from "./whoAmI.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import whoAmIProtectedFn from "./whoAmIProtected.js";

function SecurityApi(this: any, bindObj: any) {
  this.authinfo = authinfoFn.bind(bindObj);
  this.authtoken = authtokenFn.bind(bindObj);
  this.changePassword = changePasswordFn.bind(bindObj);
  this.configUpgradeCheck = configUpgradeCheckFn.bind(bindObj);
  this.configUpgradePerform = configUpgradePerformFn.bind(bindObj);
  this.createActionGroup = createActionGroupFn.bind(bindObj);
  this.createAllowlist = createAllowlistFn.bind(bindObj);
  this.createRole = createRoleFn.bind(bindObj);
  this.createRoleMapping = createRoleMappingFn.bind(bindObj);
  this.createTenant = createTenantFn.bind(bindObj);
  this.createUpdateTenancyConfig = createUpdateTenancyConfigFn.bind(bindObj);
  this.createUser = createUserFn.bind(bindObj);
  this.createUserLegacy = createUserLegacyFn.bind(bindObj);
  this.deleteActionGroup = deleteActionGroupFn.bind(bindObj);
  this.deleteDistinguishedName = deleteDistinguishedNameFn.bind(bindObj);
  this.deleteRole = deleteRoleFn.bind(bindObj);
  this.deleteRoleMapping = deleteRoleMappingFn.bind(bindObj);
  this.deleteTenant = deleteTenantFn.bind(bindObj);
  this.deleteUser = deleteUserFn.bind(bindObj);
  this.deleteUserLegacy = deleteUserLegacyFn.bind(bindObj);
  this.flushCache = flushCacheFn.bind(bindObj);
  this.generateOboToken = generateOboTokenFn.bind(bindObj);
  this.generateUserToken = generateUserTokenFn.bind(bindObj);
  this.generateUserTokenLegacy = generateUserTokenLegacyFn.bind(bindObj);
  this.getAccountDetails = getAccountDetailsFn.bind(bindObj);
  this.getActionGroup = getActionGroupFn.bind(bindObj);
  this.getActionGroups = getActionGroupsFn.bind(bindObj);
  this.getAllCertificates = getAllCertificatesFn.bind(bindObj);
  this.getAllowlist = getAllowlistFn.bind(bindObj);
  this.getAuditConfiguration = getAuditConfigurationFn.bind(bindObj);
  this.getCertificates = getCertificatesFn.bind(bindObj);
  this.getConfiguration = getConfigurationFn.bind(bindObj);
  this.getDashboardsInfo = getDashboardsInfoFn.bind(bindObj);
  this.getDistinguishedName = getDistinguishedNameFn.bind(bindObj);
  this.getDistinguishedNames = getDistinguishedNamesFn.bind(bindObj);
  this.getNodeCertificates = getNodeCertificatesFn.bind(bindObj);
  this.getPermissionsInfo = getPermissionsInfoFn.bind(bindObj);
  this.getRole = getRoleFn.bind(bindObj);
  this.getRoleMapping = getRoleMappingFn.bind(bindObj);
  this.getRoleMappings = getRoleMappingsFn.bind(bindObj);
  this.getRoles = getRolesFn.bind(bindObj);
  this.getSslinfo = getSslinfoFn.bind(bindObj);
  this.getTenancyConfig = getTenancyConfigFn.bind(bindObj);
  this.getTenant = getTenantFn.bind(bindObj);
  this.getTenants = getTenantsFn.bind(bindObj);
  this.getUser = getUserFn.bind(bindObj);
  this.getUserLegacy = getUserLegacyFn.bind(bindObj);
  this.getUsers = getUsersFn.bind(bindObj);
  this.getUsersLegacy = getUsersLegacyFn.bind(bindObj);
  this.health = healthFn.bind(bindObj);
  this.migrate = migrateFn.bind(bindObj);
  this.patchActionGroup = patchActionGroupFn.bind(bindObj);
  this.patchActionGroups = patchActionGroupsFn.bind(bindObj);
  this.patchAllowlist = patchAllowlistFn.bind(bindObj);
  this.patchAuditConfiguration = patchAuditConfigurationFn.bind(bindObj);
  this.patchConfiguration = patchConfigurationFn.bind(bindObj);
  this.patchDistinguishedName = patchDistinguishedNameFn.bind(bindObj);
  this.patchDistinguishedNames = patchDistinguishedNamesFn.bind(bindObj);
  this.patchRole = patchRoleFn.bind(bindObj);
  this.patchRoleMapping = patchRoleMappingFn.bind(bindObj);
  this.patchRoleMappings = patchRoleMappingsFn.bind(bindObj);
  this.patchRoles = patchRolesFn.bind(bindObj);
  this.patchTenant = patchTenantFn.bind(bindObj);
  this.patchTenants = patchTenantsFn.bind(bindObj);
  this.patchUser = patchUserFn.bind(bindObj);
  this.patchUsers = patchUsersFn.bind(bindObj);
  this.postDashboardsInfo = postDashboardsInfoFn.bind(bindObj);
  this.reloadHttpCertificates = reloadHttpCertificatesFn.bind(bindObj);
  this.reloadTransportCertificates = reloadTransportCertificatesFn.bind(bindObj);
  this.tenantInfo = tenantInfoFn.bind(bindObj);
  this.updateAuditConfiguration = updateAuditConfigurationFn.bind(bindObj);
  this.updateConfiguration = updateConfigurationFn.bind(bindObj);
  this.updateDistinguishedName = updateDistinguishedNameFn.bind(bindObj);
  this.validate = validateFn.bind(bindObj);
  this.whoAmI = whoAmIFn.bind(bindObj);
  this.whoAmIProtected = whoAmIProtectedFn.bind(bindObj);

  // Deprecated: Use changePassword instead.
  this.change_password = changePasswordFn.bind(bindObj);
  // Deprecated: Use configUpgradeCheck instead.
  this.config_upgrade_check = configUpgradeCheckFn.bind(bindObj);
  // Deprecated: Use configUpgradePerform instead.
  this.config_upgrade_perform = configUpgradePerformFn.bind(bindObj);
  // Deprecated: Use createActionGroup instead.
  this.create_action_group = createActionGroupFn.bind(bindObj);
  // Deprecated: Use createAllowlist instead.
  this.create_allowlist = createAllowlistFn.bind(bindObj);
  // Deprecated: Use createRole instead.
  this.create_role = createRoleFn.bind(bindObj);
  // Deprecated: Use createRoleMapping instead.
  this.create_role_mapping = createRoleMappingFn.bind(bindObj);
  // Deprecated: Use createTenant instead.
  this.create_tenant = createTenantFn.bind(bindObj);
  // Deprecated: Use createUpdateTenancyConfig instead.
  this.create_update_tenancy_config = createUpdateTenancyConfigFn.bind(bindObj);
  // Deprecated: Use createUser instead.
  this.create_user = createUserFn.bind(bindObj);
  // Deprecated: Use createUserLegacy instead.
  this.create_user_legacy = createUserLegacyFn.bind(bindObj);
  // Deprecated: Use deleteActionGroup instead.
  this.delete_action_group = deleteActionGroupFn.bind(bindObj);
  // Deprecated: Use deleteDistinguishedName instead.
  this.delete_distinguished_name = deleteDistinguishedNameFn.bind(bindObj);
  // Deprecated: Use deleteRole instead.
  this.delete_role = deleteRoleFn.bind(bindObj);
  // Deprecated: Use deleteRoleMapping instead.
  this.delete_role_mapping = deleteRoleMappingFn.bind(bindObj);
  // Deprecated: Use deleteTenant instead.
  this.delete_tenant = deleteTenantFn.bind(bindObj);
  // Deprecated: Use deleteUser instead.
  this.delete_user = deleteUserFn.bind(bindObj);
  // Deprecated: Use deleteUserLegacy instead.
  this.delete_user_legacy = deleteUserLegacyFn.bind(bindObj);
  // Deprecated: Use flushCache instead.
  this.flush_cache = flushCacheFn.bind(bindObj);
  // Deprecated: Use generateOboToken instead.
  this.generate_obo_token = generateOboTokenFn.bind(bindObj);
  // Deprecated: Use generateUserToken instead.
  this.generate_user_token = generateUserTokenFn.bind(bindObj);
  // Deprecated: Use generateUserTokenLegacy instead.
  this.generate_user_token_legacy = generateUserTokenLegacyFn.bind(bindObj);
  // Deprecated: Use getAccountDetails instead.
  this.get_account_details = getAccountDetailsFn.bind(bindObj);
  // Deprecated: Use getActionGroup instead.
  this.get_action_group = getActionGroupFn.bind(bindObj);
  // Deprecated: Use getActionGroups instead.
  this.get_action_groups = getActionGroupsFn.bind(bindObj);
  // Deprecated: Use getAllCertificates instead.
  this.get_all_certificates = getAllCertificatesFn.bind(bindObj);
  // Deprecated: Use getAllowlist instead.
  this.get_allowlist = getAllowlistFn.bind(bindObj);
  // Deprecated: Use getAuditConfiguration instead.
  this.get_audit_configuration = getAuditConfigurationFn.bind(bindObj);
  // Deprecated: Use getCertificates instead.
  this.get_certificates = getCertificatesFn.bind(bindObj);
  // Deprecated: Use getConfiguration instead.
  this.get_configuration = getConfigurationFn.bind(bindObj);
  // Deprecated: Use getDashboardsInfo instead.
  this.get_dashboards_info = getDashboardsInfoFn.bind(bindObj);
  // Deprecated: Use getDistinguishedName instead.
  this.get_distinguished_name = getDistinguishedNameFn.bind(bindObj);
  // Deprecated: Use getDistinguishedNames instead.
  this.get_distinguished_names = getDistinguishedNamesFn.bind(bindObj);
  // Deprecated: Use getNodeCertificates instead.
  this.get_node_certificates = getNodeCertificatesFn.bind(bindObj);
  // Deprecated: Use getPermissionsInfo instead.
  this.get_permissions_info = getPermissionsInfoFn.bind(bindObj);
  // Deprecated: Use getRole instead.
  this.get_role = getRoleFn.bind(bindObj);
  // Deprecated: Use getRoleMapping instead.
  this.get_role_mapping = getRoleMappingFn.bind(bindObj);
  // Deprecated: Use getRoleMappings instead.
  this.get_role_mappings = getRoleMappingsFn.bind(bindObj);
  // Deprecated: Use getRoles instead.
  this.get_roles = getRolesFn.bind(bindObj);
  // Deprecated: Use getSslinfo instead.
  this.get_sslinfo = getSslinfoFn.bind(bindObj);
  // Deprecated: Use getTenancyConfig instead.
  this.get_tenancy_config = getTenancyConfigFn.bind(bindObj);
  // Deprecated: Use getTenant instead.
  this.get_tenant = getTenantFn.bind(bindObj);
  // Deprecated: Use getTenants instead.
  this.get_tenants = getTenantsFn.bind(bindObj);
  // Deprecated: Use getUser instead.
  this.get_user = getUserFn.bind(bindObj);
  // Deprecated: Use getUserLegacy instead.
  this.get_user_legacy = getUserLegacyFn.bind(bindObj);
  // Deprecated: Use getUsers instead.
  this.get_users = getUsersFn.bind(bindObj);
  // Deprecated: Use getUsersLegacy instead.
  this.get_users_legacy = getUsersLegacyFn.bind(bindObj);
  // Deprecated: Use patchActionGroup instead.
  this.patch_action_group = patchActionGroupFn.bind(bindObj);
  // Deprecated: Use patchActionGroups instead.
  this.patch_action_groups = patchActionGroupsFn.bind(bindObj);
  // Deprecated: Use patchAllowlist instead.
  this.patch_allowlist = patchAllowlistFn.bind(bindObj);
  // Deprecated: Use patchAuditConfiguration instead.
  this.patch_audit_configuration = patchAuditConfigurationFn.bind(bindObj);
  // Deprecated: Use patchConfiguration instead.
  this.patch_configuration = patchConfigurationFn.bind(bindObj);
  // Deprecated: Use patchDistinguishedName instead.
  this.patch_distinguished_name = patchDistinguishedNameFn.bind(bindObj);
  // Deprecated: Use patchDistinguishedNames instead.
  this.patch_distinguished_names = patchDistinguishedNamesFn.bind(bindObj);
  // Deprecated: Use patchRole instead.
  this.patch_role = patchRoleFn.bind(bindObj);
  // Deprecated: Use patchRoleMapping instead.
  this.patch_role_mapping = patchRoleMappingFn.bind(bindObj);
  // Deprecated: Use patchRoleMappings instead.
  this.patch_role_mappings = patchRoleMappingsFn.bind(bindObj);
  // Deprecated: Use patchRoles instead.
  this.patch_roles = patchRolesFn.bind(bindObj);
  // Deprecated: Use patchTenant instead.
  this.patch_tenant = patchTenantFn.bind(bindObj);
  // Deprecated: Use patchTenants instead.
  this.patch_tenants = patchTenantsFn.bind(bindObj);
  // Deprecated: Use patchUser instead.
  this.patch_user = patchUserFn.bind(bindObj);
  // Deprecated: Use patchUsers instead.
  this.patch_users = patchUsersFn.bind(bindObj);
  // Deprecated: Use postDashboardsInfo instead.
  this.post_dashboards_info = postDashboardsInfoFn.bind(bindObj);
  // Deprecated: Use reloadHttpCertificates instead.
  this.reload_http_certificates = reloadHttpCertificatesFn.bind(bindObj);
  // Deprecated: Use reloadTransportCertificates instead.
  this.reload_transport_certificates = reloadTransportCertificatesFn.bind(bindObj);
  // Deprecated: Use tenantInfo instead.
  this.tenant_info = tenantInfoFn.bind(bindObj);
  // Deprecated: Use updateAuditConfiguration instead.
  this.update_audit_configuration = updateAuditConfigurationFn.bind(bindObj);
  // Deprecated: Use updateConfiguration instead.
  this.update_configuration = updateConfigurationFn.bind(bindObj);
  // Deprecated: Use updateDistinguishedName instead.
  this.update_distinguished_name = updateDistinguishedNameFn.bind(bindObj);
  // Deprecated: Use whoAmI instead.
  this.who_am_i = whoAmIFn.bind(bindObj);
  // Deprecated: Use whoAmIProtected instead.
  this.who_am_i_protected = whoAmIProtectedFn.bind(bindObj);
}

export = SecurityApi;
