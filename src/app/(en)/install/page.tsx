import { InstallPage } from "@/components/InstallPage";
import { installMetadata } from "@/data/install";

export const metadata = installMetadata("en");

export default function Page() {
  return <InstallPage locale="en" />;
}
