/**
 * Guide registry — aggregates every article content file into typed,
 * ordered journeys. Adding a new guide = create one article file and add one
 * entry here.
 */

import { articleHref, sortByOrder, type GuideArticle, type GuideProduct } from './types';

// Shared business-application articles
import * as sharedAccessingYourApplication from './articles/shared-accessing-your-application';
import * as sharedCustomDomains from './articles/shared-custom-domains';
import * as sharedUserAccessBasics from './articles/shared-user-access-basics';
import * as sharedBackupsAndRestoreRequests from './articles/shared-backups-and-restore-requests';
import * as sharedDataExport from './articles/shared-data-export';
import * as sharedGettingSupport from './articles/shared-getting-support';
import * as sharedMaintenanceNotifications from './articles/shared-maintenance-notifications';

// Dolibarr
import * as dolibarrGettingStarted from './articles/dolibarr-getting-started';
import * as dolibarrAccessingYourDolibarr from './articles/dolibarr-accessing-your-dolibarr';
import * as dolibarrSetUpYourFirstAdministrator from './articles/dolibarr-set-up-your-first-administrator';
import * as dolibarrConfigureCompanyInformation from './articles/dolibarr-configure-company-information';
import * as dolibarrCreateUsersAndGroups from './articles/dolibarr-create-users-and-groups';
import * as dolibarrUnderstandUsersGroupsAndPermissions from './articles/dolibarr-understand-users-groups-and-permissions';
import * as dolibarrEnableAndConfigureBusinessModules from './articles/dolibarr-enable-and-configure-business-modules';
import * as dolibarrConfigureYourCustomDomain from './articles/dolibarr-configure-your-custom-domain';
import * as dolibarrConfigureSsoWhenIncluded from './articles/dolibarr-configure-sso-when-included';
import * as dolibarrBackupsAndRestoreRequests from './articles/dolibarr-backups-and-restore-requests';
import * as dolibarrExportYourBusinessData from './articles/dolibarr-export-your-business-data';
import * as dolibarrRequestSupport from './articles/dolibarr-request-support';

// EspoCRM
import * as espocrmGettingStarted from './articles/espocrm-getting-started';
import * as espocrmAccessingEspocrm from './articles/espocrm-accessing-espocrm';
import * as espocrmSetUpYourAdministrator from './articles/espocrm-set-up-your-administrator';
import * as espocrmCreateUsersAndTeams from './articles/espocrm-create-users-and-teams';
import * as espocrmConfigureRolesAndPermissions from './articles/espocrm-configure-roles-and-permissions';
import * as espocrmConfigureBasicCrmSettings from './articles/espocrm-configure-basic-crm-settings';
import * as espocrmConfigureEmailIntegration from './articles/espocrm-configure-email-integration';
import * as espocrmConfigureYourCustomDomain from './articles/espocrm-configure-your-custom-domain';
import * as espocrmConfigureSsoWhenIncluded from './articles/espocrm-configure-sso-when-included';
import * as espocrmBackupsAndRestoreRequests from './articles/espocrm-backups-and-restore-requests';
import * as espocrmExportYourData from './articles/espocrm-export-your-data';
import * as espocrmRequestSupport from './articles/espocrm-request-support';

// Twenty CRM
import * as twentyCrmGettingStarted from './articles/twenty-crm-getting-started';
import * as twentyCrmAccessingTwentyCrm from './articles/twenty-crm-accessing-twenty-crm';
import * as twentyCrmConfigureYourWorkspace from './articles/twenty-crm-configure-your-workspace';
import * as twentyCrmAddUsers from './articles/twenty-crm-add-users';
import * as twentyCrmConfigureRolesAndAccess from './articles/twenty-crm-configure-roles-and-access';
import * as twentyCrmConfigureYourCustomDomain from './articles/twenty-crm-configure-your-custom-domain';
import * as twentyCrmBackupsAndRestoreRequests from './articles/twenty-crm-backups-and-restore-requests';
import * as twentyCrmExportYourData from './articles/twenty-crm-export-your-data';
import * as twentyCrmUnderstandSsoAvailability from './articles/twenty-crm-understand-sso-availability';
import * as twentyCrmRequestSupport from './articles/twenty-crm-request-support';

// Managed Application Hosting
import * as mahGettingStarted from './articles/mah-getting-started';
import * as mahWhatSmescloudNeeds from './articles/mah-what-smescloud-needs-from-your-application';
import * as mahUnderstandTheDeploymentPackage from './articles/mah-understand-the-deployment-package';
import * as mahUnderstandTheK8sDirectory from './articles/mah-understand-the-k8s-directory';
import * as mahCopyTheKubernetesManifests from './articles/mah-copy-the-kubernetes-manifests-into-your-repository';
import * as mahContainerImageAndRegistry from './articles/mah-container-image-and-registry-requirements';
import * as mahEnvironmentVariablesAndSecrets from './articles/mah-environment-variables-and-secrets';
import * as mahConfigureHealthChecks from './articles/mah-configure-health-checks';
import * as mahConfigureApplicationPorts from './articles/mah-configure-application-ports';
import * as mahConfigurePersistentStorage from './articles/mah-configure-persistent-storage';
import * as mahConfigureYourDomain from './articles/mah-configure-your-domain';
import * as mahUnderstandTlsHttps from './articles/mah-understand-tls-https';
import * as mahAccessArgocd from './articles/mah-access-argocd';
import * as mahFindYourApplicationInArgocd from './articles/mah-find-your-application-in-argocd';
import * as mahUnderstandSyncStatus from './articles/mah-understand-sync-status';
import * as mahDeployANewApplicationVersion from './articles/mah-deploy-a-new-application-version';
import * as mahRollBackADeployment from './articles/mah-roll-back-a-deployment';
import * as mahViewApplicationLogs from './articles/mah-view-application-logs';
import * as mahUnderstandMonitoringAndAlerts from './articles/mah-understand-monitoring-and-alerts';
import * as mahRequestCpuOrMemoryChanges from './articles/mah-request-cpu-or-memory-changes';
import * as mahUnderstandBackupsForStatefulWorkloads from './articles/mah-understand-backups-for-stateful-workloads';
import * as mahRequestARestore from './articles/mah-request-a-restore';
import * as mahUnderstandMaintenanceCommunications from './articles/mah-understand-maintenance-communications';
import * as mahRequestSupport from './articles/mah-request-support';

// Managed Kubernetes Namespaces
import * as mknGettingStarted from './articles/mkn-getting-started';

// Managed Kubernetes Namespaces — Direct Access
import * as mknDirectGettingStarted from './articles/mkn-direct-getting-started';
import * as mknDirectReceiveYourKubeconfigSecurely from './articles/mkn-direct-receive-your-kubeconfig-securely';
import * as mknDirectStoreYourKubeconfigSafely from './articles/mkn-direct-store-your-kubeconfig-safely';
import * as mknDirectInstallKubectl from './articles/mkn-direct-install-kubectl';
import * as mknDirectConnectToYourNamespace from './articles/mkn-direct-connect-to-your-namespace';
import * as mknDirectVerifyYourAccess from './articles/mkn-direct-verify-your-access';
import * as mknDirectUnderstandYourNamespaceBoundary from './articles/mkn-direct-understand-your-namespace-boundary';
import * as mknDirectUnderstandCpuAndMemoryQuotas from './articles/mkn-direct-understand-cpu-and-memory-quotas';
import * as mknDirectDeployAWorkload from './articles/mkn-direct-deploy-a-workload';
import * as mknDirectCreateAService from './articles/mkn-direct-create-a-service';
import * as mknDirectPublishAnApplication from './articles/mkn-direct-publish-an-application';
import * as mknDirectConfigureACustomDomain from './articles/mkn-direct-configure-a-custom-domain';
import * as mknDirectUsePersistentStorage from './articles/mkn-direct-use-persistent-storage';
import * as mknDirectWorkWithConfigmaps from './articles/mkn-direct-work-with-configmaps';
import * as mknDirectWorkWithSecrets from './articles/mkn-direct-work-with-secrets';
import * as mknDirectUnderstandNetworkPolicies from './articles/mkn-direct-understand-network-policies';
import * as mknDirectViewPodsAndLogs from './articles/mkn-direct-view-pods-and-logs';
import * as mknDirectRestartADeployment from './articles/mkn-direct-restart-a-deployment';
import * as mknDirectRequestMoreResources from './articles/mkn-direct-request-more-resources';
import * as mknDirectUnderstandBackupOptions from './articles/mkn-direct-understand-backup-options';
import * as mknDirectRequestSupport from './articles/mkn-direct-request-support';

// Managed Kubernetes Namespaces — Managed GitOps
import * as mknGitopsGettingStarted from './articles/mkn-gitops-getting-started-with-managed-gitops';
import * as mknGitopsUnderstandTheRepositoryWorkflow from './articles/mkn-gitops-understand-the-repository-workflow';
import * as mknGitopsPrepareKubernetesManifests from './articles/mkn-gitops-prepare-kubernetes-manifests';
import * as mknGitopsSubmitManifestChanges from './articles/mkn-gitops-submit-manifest-changes';
import * as mknGitopsAccessArgocd from './articles/mkn-gitops-access-argocd';
import * as mknGitopsFindYourApplication from './articles/mkn-gitops-find-your-application';
import * as mknGitopsUnderstandSyncedAndOutofsync from './articles/mkn-gitops-understand-synced-and-outofsync';
import * as mknGitopsUnderstandHealthyAndDegraded from './articles/mkn-gitops-understand-healthy-and-degraded';
import * as mknGitopsDeployThroughGit from './articles/mkn-gitops-deploy-through-git';
import * as mknGitopsRollBackThroughGit from './articles/mkn-gitops-roll-back-through-git';
import * as mknGitopsTroubleshootAFailedSync from './articles/mkn-gitops-troubleshoot-a-failed-sync';
import * as mknGitopsUnderstandResourceLimits from './articles/mkn-gitops-understand-resource-limits';
import * as mknGitopsConfigurePersistentStorage from './articles/mkn-gitops-configure-persistent-storage';
import * as mknGitopsConfigureDomainsAndHttps from './articles/mkn-gitops-configure-domains-and-https';
import * as mknGitopsUnderstandBackupOptions from './articles/mkn-gitops-understand-backup-options';
import * as mknGitopsRequestResourceChanges from './articles/mkn-gitops-request-resource-changes';
import * as mknGitopsRequestSupport from './articles/mkn-gitops-request-support';

const shared: GuideArticle[] = [
  sharedAccessingYourApplication.accessingYourApplication,
  sharedCustomDomains.customDomains,
  sharedUserAccessBasics.userAccessBasics,
  sharedBackupsAndRestoreRequests.backupsAndRestoreRequests,
  sharedDataExport.dataExport,
  sharedGettingSupport.gettingSupport,
  sharedMaintenanceNotifications.maintenanceNotifications
];

export const guideProducts: GuideProduct[] = [
  {
    key: 'dolibarr',
    name: 'Dolibarr ERP',
    tagline: 'Set up and run your managed Dolibarr ERP/CRM.',
    category: 'managed-business-applications',
    path: 'dolibarr',
    articles: sortByOrder([
      dolibarrGettingStarted.dolibarrGettingStarted,
      dolibarrAccessingYourDolibarr.dolibarrAccessingYourDolibarr,
      dolibarrSetUpYourFirstAdministrator.dolibarrSetUpYourFirstAdministrator,
      dolibarrConfigureCompanyInformation.dolibarrConfigureCompanyInformation,
      dolibarrCreateUsersAndGroups.dolibarrCreateUsersAndGroups,
      dolibarrUnderstandUsersGroupsAndPermissions.dolibarrUnderstandUsersGroupsAndPermissions,
      dolibarrEnableAndConfigureBusinessModules.dolibarrEnableAndConfigureBusinessModules,
      dolibarrConfigureYourCustomDomain.dolibarrConfigureYourCustomDomain,
      dolibarrConfigureSsoWhenIncluded.dolibarrConfigureSsoWhenIncluded,
      dolibarrBackupsAndRestoreRequests.dolibarrBackupsAndRestoreRequests,
      dolibarrExportYourBusinessData.dolibarrExportYourBusinessData,
      dolibarrRequestSupport.dolibarrRequestSupport
    ])
  },
  {
    key: 'espocrm',
    name: 'EspoCRM',
    tagline: 'Set up and run your managed EspoCRM.',
    category: 'managed-business-applications',
    path: 'espocrm',
    articles: sortByOrder([
      espocrmGettingStarted.espocrmGettingStarted,
      espocrmAccessingEspocrm.espocrmAccessingEspocrm,
      espocrmSetUpYourAdministrator.espocrmSetUpYourAdministrator,
      espocrmCreateUsersAndTeams.espocrmCreateUsersAndTeams,
      espocrmConfigureRolesAndPermissions.espocrmConfigureRolesAndPermissions,
      espocrmConfigureBasicCrmSettings.espocrmConfigureBasicCrmSettings,
      espocrmConfigureEmailIntegration.espocrmConfigureEmailIntegration,
      espocrmConfigureYourCustomDomain.espocrmConfigureYourCustomDomain,
      espocrmConfigureSsoWhenIncluded.espocrmConfigureSsoWhenIncluded,
      espocrmBackupsAndRestoreRequests.espocrmBackupsAndRestoreRequests,
      espocrmExportYourData.espocrmExportYourData,
      espocrmRequestSupport.espocrmRequestSupport
    ])
  },
  {
    key: 'twenty-crm',
    name: 'Twenty CRM',
    tagline: 'Set up and run your managed Twenty CRM workspace.',
    category: 'managed-business-applications',
    path: 'twenty-crm',
    articles: sortByOrder([
      twentyCrmGettingStarted.twentyCrmGettingStarted,
      twentyCrmAccessingTwentyCrm.twentyCrmAccessingTwentyCrm,
      twentyCrmConfigureYourWorkspace.twentyCrmConfigureYourWorkspace,
      twentyCrmAddUsers.twentyCrmAddUsers,
      twentyCrmConfigureRolesAndAccess.twentyCrmConfigureRolesAndAccess,
      twentyCrmConfigureYourCustomDomain.twentyCrmConfigureYourCustomDomain,
      twentyCrmBackupsAndRestoreRequests.twentyCrmBackupsAndRestoreRequests,
      twentyCrmExportYourData.twentyCrmExportYourData,
      twentyCrmUnderstandSsoAvailability.twentyCrmUnderstandSsoAvailability,
      twentyCrmRequestSupport.twentyCrmRequestSupport
    ])
  },
  {
    key: 'mah',
    name: 'Managed Application Hosting',
    tagline: 'Deploy and operate your own application on SMEsCloud.',
    category: 'managed-application-hosting',
    path: '',
    articles: sortByOrder([
      mahGettingStarted.gettingStarted,
      mahWhatSmescloudNeeds.whatSmescloudNeedsFromYourApplication,
      mahUnderstandTheDeploymentPackage.understandTheDeploymentPackage,
      mahUnderstandTheK8sDirectory.understandTheK8sDirectory,
      mahCopyTheKubernetesManifests.copyTheKubernetesManifestsIntoYourRepository,
      mahContainerImageAndRegistry.containerImageAndRegistryRequirements,
      mahEnvironmentVariablesAndSecrets.environmentVariablesAndSecrets,
      mahConfigureHealthChecks.configureHealthChecks,
      mahConfigureApplicationPorts.configureApplicationPorts,
      mahConfigurePersistentStorage.configurePersistentStorage,
      mahConfigureYourDomain.configureYourDomain,
      mahUnderstandTlsHttps.understandTlsHttps,
      mahAccessArgocd.accessArgocd,
      mahFindYourApplicationInArgocd.findYourApplicationInArgocd,
      mahUnderstandSyncStatus.understandSyncStatus,
      mahDeployANewApplicationVersion.deployANewApplicationVersion,
      mahRollBackADeployment.rollBackADeployment,
      mahViewApplicationLogs.viewApplicationLogs,
      mahUnderstandMonitoringAndAlerts.understandMonitoringAndAlerts,
      mahRequestCpuOrMemoryChanges.requestCpuOrMemoryChanges,
      mahUnderstandBackupsForStatefulWorkloads.understandBackupsForStatefulWorkloads,
      mahRequestARestore.requestARestore,
      mahUnderstandMaintenanceCommunications.understandMaintenanceCommunications,
      mahRequestSupport.requestSupport
    ])
  },
  {
    key: 'mkn',
    name: 'Managed Kubernetes Namespaces',
    tagline: 'Choose direct access or managed GitOps for your namespace.',
    category: 'managed-kubernetes-namespaces',
    path: '',
    articles: sortByOrder([mknGettingStarted.gettingStarted])
  },
  {
    key: 'direct-access',
    name: 'Direct Kubernetes Access',
    tagline: 'Work in your namespace with kubectl.',
    category: 'managed-kubernetes-namespaces',
    path: 'direct-access',
    articles: sortByOrder([
      mknDirectGettingStarted.gettingStarted,
      mknDirectReceiveYourKubeconfigSecurely.receiveYourKubeconfigSecurely,
      mknDirectStoreYourKubeconfigSafely.storeYourKubeconfigSafely,
      mknDirectInstallKubectl.installKubectl,
      mknDirectConnectToYourNamespace.connectToYourNamespace,
      mknDirectVerifyYourAccess.verifyYourAccess,
      mknDirectUnderstandYourNamespaceBoundary.understandYourNamespaceBoundary,
      mknDirectUnderstandCpuAndMemoryQuotas.understandCpuAndMemoryQuotas,
      mknDirectDeployAWorkload.deployAWorkload,
      mknDirectCreateAService.createAService,
      mknDirectPublishAnApplication.publishAnApplication,
      mknDirectConfigureACustomDomain.configureACustomDomain,
      mknDirectUsePersistentStorage.usePersistentStorage,
      mknDirectWorkWithConfigmaps.workWithConfigMaps,
      mknDirectWorkWithSecrets.workWithSecrets,
      mknDirectUnderstandNetworkPolicies.understandNetworkPolicies,
      mknDirectViewPodsAndLogs.viewPodsAndLogs,
      mknDirectRestartADeployment.restartADeployment,
      mknDirectRequestMoreResources.requestMoreResources,
      mknDirectUnderstandBackupOptions.understandBackupOptions,
      mknDirectRequestSupport.requestSupport
    ])
  },
  {
    key: 'managed-gitops',
    name: 'Managed GitOps',
    tagline: 'Deploy to your namespace through Git and ArgoCD.',
    category: 'managed-kubernetes-namespaces',
    path: 'managed-gitops',
    articles: sortByOrder([
      mknGitopsGettingStarted.gettingStartedWithManagedGitops,
      mknGitopsUnderstandTheRepositoryWorkflow.understandTheRepositoryWorkflow,
      mknGitopsPrepareKubernetesManifests.prepareKubernetesManifests,
      mknGitopsSubmitManifestChanges.submitManifestChanges,
      mknGitopsAccessArgocd.accessArgocd,
      mknGitopsFindYourApplication.findYourApplication,
      mknGitopsUnderstandSyncedAndOutofsync.understandSyncedAndOutofsync,
      mknGitopsUnderstandHealthyAndDegraded.understandHealthyAndDegraded,
      mknGitopsDeployThroughGit.deployThroughGit,
      mknGitopsRollBackThroughGit.rollBackThroughGit,
      mknGitopsTroubleshootAFailedSync.troubleshootAFailedSync,
      mknGitopsUnderstandResourceLimits.understandResourceLimits,
      mknGitopsConfigurePersistentStorage.configurePersistentStorage,
      mknGitopsConfigureDomainsAndHttps.configureDomainsAndHttps,
      mknGitopsUnderstandBackupOptions.understandBackupOptions,
      mknGitopsRequestResourceChanges.requestResourceChanges,
      mknGitopsRequestSupport.requestSupport
    ])
  }
];

export const allArticles: GuideArticle[] = [...shared, ...guideProducts.flatMap((product) => product.articles)];

export function getProductsByCategory(category: GuideArticle['category']): GuideProduct[] {
  return guideProducts.filter((product) => product.category === category);
}

export function getSharedArticles(): GuideArticle[] {
  return sortByOrder(shared);
}

export function findArticle(segments: string[]): GuideArticle | undefined {
  const href = `/guides/${segments.join('/')}`;
  return allArticles.find((article) => articleHref(article) === href);
}

export function getJourney(article: GuideArticle): GuideArticle[] {
  const product = guideProducts.find((item) => item.key === article.product);
  return product ? product.articles : getSharedArticles();
}

export function getProduct(article: GuideArticle): GuideProduct | undefined {
  return guideProducts.find((item) => item.key === article.product);
}

export { articleHref, sortByOrder, CATEGORY_LABELS, PRODUCT_LABELS } from './types';
export type { GuideArticle, GuideProduct, ContentBlock } from './types';
