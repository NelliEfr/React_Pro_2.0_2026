import type { FC } from 'react';
import { DATA_ATTR_NAME } from './configs.ts';
import { createPortal } from 'react-dom';

export const ModalContainer: FC = () => {
    return createPortal(<div data-type={DATA_ATTR_NAME} />, document.body);
};
