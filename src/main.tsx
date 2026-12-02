import { ConfirmProvider, syncThemeClass, Toaster, TooltipProvider } from '@kit/ui';
import React from 'react';
import ReactDOM from 'react-dom/client';

import LayoutApp from '@/app/layout/LayoutApp';
import { PageLogBeautifier } from '@/pages/log-beautifier';

import './app/styles/index.css';

syncThemeClass();

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<TooltipProvider>
			<ConfirmProvider title='확인' confirmText='확인' cancelText='취소'>
				<LayoutApp>
					<PageLogBeautifier />
				</LayoutApp>
				<Toaster />
			</ConfirmProvider>
		</TooltipProvider>
	</React.StrictMode>,
);
