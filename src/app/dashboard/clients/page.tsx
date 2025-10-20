import { customFetch } from "@/src/services/rest.service";
import { ClientTable } from "../../../clients/components/ClientTable";
import { IAllClients } from "@/src/clients";
import { ErrorResponsePage } from "@/src/components";

const getClients = async () => {
  const {
    data: { data },
    error
  } = await customFetch<IAllClients>(
    "client",
    {
      cache: "no-cache"
    },
    { data: [] }
  );

  return { data, error };
};

const ClientsPage = async () => {
  const { data, error } = await getClients();

  if (error) return <ErrorResponsePage />;

  return <ClientTable clients={data} />;
};

export default ClientsPage;
