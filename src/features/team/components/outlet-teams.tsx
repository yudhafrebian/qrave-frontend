import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

interface OutletTeamsProps {
  
}

const OutletTeams: React.FC<OutletTeamsProps> = (props) => {
  return (
    <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center">
            <Button><Plus /> Tambah Staff</Button>
            <Button><Plus /> Tambah Staff</Button>
        </div>
    </div>
  )
}

export default OutletTeams