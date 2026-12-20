import { InstallPage } from "@/components/InstallPage";
import { installMetadata } from "@/data/install";

export const metadata = installMetadata("pt");

export default function Page() {
  return <InstallPage locale="pt" />;
}
