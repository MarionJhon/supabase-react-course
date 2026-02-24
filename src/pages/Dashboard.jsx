import ChartMetrix from "../components/Chart";
import { useEffect, useState } from "react";
import { getSalesDeals } from "../libs/actions/dashboard";
import supabase from "../supabase/client";
import Form from "../components/Form";

const Dashboard = () => {
  const [metrics, setMetrics] = useState([]);

  const fetchMetrix = async () => {
    try {
      const { data, error } = await getSalesDeals();

      if (error) {
        throw error;
      }
      setMetrics(data);
    } catch (error) {
      console.error("Error fetching metrix: ", error);
    }
  };

  useEffect(() => {
    fetchMetrix();

    const channel = supabase
      .channel("deal-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "sales_deals",
        },
        (payload) => {
          console.log(payload);
          fetchMetrix();
        }
      )
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, []);

  return (
    <div className="dashboard-wrapper">
      <div className="chart-container">
        <h2>Total Sales This Quarter ()</h2>
        <ChartMetrix metrics={metrics} />
      </div>
      <Form />
    </div>
  );
};

export default Dashboard;
