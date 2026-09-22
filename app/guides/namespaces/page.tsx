import { permanentRedirect } from 'next/navigation';

export default function OldNamespaceGuidesPage() {
  permanentRedirect('/guides/managed-kubernetes-namespaces');
}
