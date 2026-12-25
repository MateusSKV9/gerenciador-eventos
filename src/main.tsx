import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { CategoryProvider, EventProvider, ThemeProvider, ToastProvider } from "@/providers";
import App from "@/App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<BrowserRouter>
			<ThemeProvider>
				<ToastProvider>
					<EventProvider>
						<CategoryProvider>
							<App />
						</CategoryProvider>
					</EventProvider>
				</ToastProvider>
			</ThemeProvider>
		</BrowserRouter>
	</StrictMode>
);
