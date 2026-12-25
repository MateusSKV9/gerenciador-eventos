import type { ReactNode } from "react";
import { ThemeProvider, ToastProvider } from "@/providers";
import { CategoryProvider } from "@/features/categories";
import { EventProvider } from "@/features/events";

interface AppProvidersProps {
	children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
	return (
		<ThemeProvider>
			<ToastProvider>
				<EventProvider>
					<CategoryProvider>{children}</CategoryProvider>
				</EventProvider>
			</ToastProvider>
		</ThemeProvider>
	);
}
