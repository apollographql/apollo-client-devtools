import { useDevToolsSelector } from "../../machines/devtoolsMachine";
import { PortNotOpenModal } from "./PortNotOpenModal";
import { UnknownErrorModal } from "./UnknownErrorModal";
import { cloneElement } from "react";

export function ErrorModals() {
  const openPortNotOpenModal = useDevToolsSelector(
    (state) => state.context.listening === false
  );

  const isErrorState = useDevToolsSelector(
    (state) => state.value.initialization === "error"
  );
  const modals = [
    <PortNotOpenModal key="portNotOpen" open={openPortNotOpenModal} />,
    <UnknownErrorModal key="unknownError" open={isErrorState} />,
  ];

  let atLeastOneModalOpen = false;
  return (
    <>
      {modals.map((modal) => {
        if (modal.props.open) {
          if (atLeastOneModalOpen) {
            // we only want to show one open modal at once, even if more than one would qualify to be open.
            return cloneElement(modal, { open: false });
          }
          atLeastOneModalOpen = true;
        }
        return modal;
      })}
    </>
  );
}
