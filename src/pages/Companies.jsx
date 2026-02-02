import CompanyForm from "../components/CompanyForm";
import CompanyTable from "../components/CompanyTable";

const Companies = () => {
  return (
    <>
      {/* Header */}
      <div className="mb-4">
        <h2 className="fw-bold section-title">Company Applications</h2>
          <p className="text-muted mb-4">
            Manage and track student placement applications
          </p>

      </div>

     
      <CompanyForm />

      <CompanyTable />
    </>
  );
};

export default Companies;
