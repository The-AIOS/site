import { InstallPage } from "@/components/InstallPage";
import { installMetadata } from "@/data/install";

export const metadata = installMetadata("es");

export default function Page() {
  return <InstallPage locale="es" />;
}
