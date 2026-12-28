import { useState } from 'react';
import { Button, CloseButton, Dialog, Input, Portal } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '../stores/appStore';
import { useRoutesStore, type UserRoute } from '../stores/routesStore';
import { getErrorMessage } from '../utils/errorMessage';

export function RenameRouteDialog({
  route,
  initialName = route.name,
  onRenamed,
  onClose,
}: {
  route: UserRoute;
  initialName?: string;
  onRenamed?: (name: string) => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const updateRoute = useRoutesStore(state => state.updateRoute);
  const [pendingRename, setPendingRename] = useState(initialName);
  const [isSubmittingAction, setIsSubmittingAction] = useState(false);

  const handleRenameRoute = async () => {
    const trimmedName = pendingRename.trim();
    if (!trimmedName || isSubmittingAction) return;
    try {
      setIsSubmittingAction(true);
      await updateRoute(route.id, { name: trimmedName });
      const app = useAppStore.getState();
      if (app.currentRouteId === route.id) app.setCurrentRouteName(trimmedName);
      onRenamed?.(trimmedName);
      onClose();
    } catch (error) {
      alert(
        `${t('errors.routeRenameError')}: ${getErrorMessage(error, t('common.unknownError'))}`
      );
    } finally {
      setIsSubmittingAction(false);
    }
  };

  return (
    <Dialog.Root
      open
      onOpenChange={details => {
        if (isSubmittingAction) {
          return;
        }

        if (!details.open) onClose();
      }}
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>
                {t('routeBuilder:dialogs.renameTitle')}
              </Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <Input
                value={pendingRename}
                maxLength={300}
                onChange={event => setPendingRename(event.target.value)}
                aria-label={t('routeBuilder:labels.roadbookName')}
                placeholder={t('routeBuilder:labels.roadbookName')}
                autoFocus
                onKeyDown={event => {
                  if (event.key === 'Enter') {
                    event.preventDefault();
                    void handleRenameRoute();
                  }
                }}
              />
            </Dialog.Body>
            <Dialog.Footer>
              <Button
                variant="outline"
                onClick={onClose}
                disabled={isSubmittingAction}
                mr={3}
              >
                {t('common.cancel')}
              </Button>
              <Button
                colorScheme="blue"
                onClick={() => void handleRenameRoute()}
                loading={isSubmittingAction}
                disabled={!pendingRename.trim()}
              >
                {t('common.save')}
              </Button>
            </Dialog.Footer>
            <Dialog.CloseTrigger asChild>
              <CloseButton
                aria-label={t('common.close')}
                size="sm"
                disabled={isSubmittingAction}
              />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
