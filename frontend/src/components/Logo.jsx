import { HugeiconsIcon } from "@hugeicons/react";
import { BriefcaseBusinessIcon } from "@hugeicons/core-free-icons";
function Logo() {
  return (
    <div className="bg-black p-2 rounded-full border-2 border-amber-50/50">
        <HugeiconsIcon
            icon={BriefcaseBusinessIcon}
            size={23}
            color="#ffffff"
        />
    </div>
  )
}

export default Logo
