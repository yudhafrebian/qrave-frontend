import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Spinner } from "@/components/ui/spinner";

interface ConfirmationDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  title: string;
  description?: string;
  cancelButton?: string;
  cancelButtonVariant?:
    | "default"
    | "outline"
    | "ghost"
    | "link"
    | "secondary"
    | "destructive";
  confirmButtonVariant?:
    | "default"
    | "outline"
    | "ghost"
    | "link"
    | "secondary"
    | "destructive";
  confirmButton: string;
  isPending: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = (props) => {
  return (
    <AlertDialog
      open={props.open}
      onOpenChange={(open) => {
        if (!props.isPending) {
          props.setOpen(open);
        }
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{props.title}</AlertDialogTitle>
          {props.description && (
            <AlertDialogDescription>{props.description}</AlertDialogDescription>
          )}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            onClick={() => props.onCancel()}
            variant={
              props.cancelButtonVariant ? props.cancelButtonVariant : "outline"
            }
          >
            {props.cancelButton ? props.cancelButton : "Batal"}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={() => props.onConfirm()}
            variant={
              props.confirmButtonVariant
                ? props.confirmButtonVariant
                : "destructive"
            }
            disabled={props.isPending}
            className="transition ease-in-out duration-200"
          >
            {props.isPending ? <Spinner /> : props.confirmButton}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ConfirmationDialog;
