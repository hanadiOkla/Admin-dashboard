import React from "react";
import App from "./App";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import { createRoot } from "react-dom/client"; // ✅ Import from react-dom/client
import Dashboard from "./pages/dashboard/Dashboard";
import Team from "./pages/team/Team";
import Contacts from "./pages/contacts/Contacts";
import Invoices from "./pages/invoices/Invoices";
import Form from "./pages/form/Form";
import Faq from "./pages/faq/Faq";
import Calendar from "./pages/calendar/Calendar";
import BarChart from "./pages/barChart/BarChart";
import  PieChart from "./pages/pieChart/PieChart";
import LineChart from "./pages/lineChart/LineChart";
import GeographyChart from "./pages/geographyChart/GeographyChart";
import NotFound from "./pages/notFound/NotFound";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Dashboard />} />
      <Route path="team" element={<Team />} />
      <Route path="contacts" element={<Contacts />} />
      <Route path="invoices" element={<Invoices />} />

      <Route path="form" element={<Form />} />
      <Route path="calendar" element={<Calendar />} />
      <Route path="faq" element={<Faq />} />

      <Route path="barChart" element={<BarChart />} />
      <Route path="pieChart" element={<PieChart />} />
      <Route path="lineChart" element={<LineChart />} />
      <Route path="geographyChart" element={<GeographyChart />} />


      <Route path="*" element={<NotFound />} />
    </Route>
  )
);

const rootElement = document.getElementById("root");
const root = createRoot(rootElement); // ✅ Use createRoot directly
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);