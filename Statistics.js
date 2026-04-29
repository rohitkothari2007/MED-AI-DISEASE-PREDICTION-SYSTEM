import React, { useEffect, useState } from "react";
import "./Statistics.css";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function Statistics() {

  const [stats, setStats] = useState(null);

  useEffect(() => {

    fetch(
      "http://127.0.0.1:5000/statistics"
    )
      .then(response => response.json())
      .then(data => {

        console.log(
          "Statistics Data:",
          data
        );

        setStats(data);

      })
      .catch(error => {

        console.error(
          "Statistics Fetch Error:",
          error
        );

      });

  }, []);


  if (!stats) {

    return <h2>Loading Statistics...</h2>;

  }


  const chartData = [

    {
      name: "Normal",
      cases:
        stats.disease_counts.NORMAL
    },

    {
      name: "Pneumonia",
      cases:
        stats.disease_counts.PNEUMONIA
    },

    {
      name: "Tuberculosis",
      cases:
        stats.disease_counts.TUBERCULOSIS
    }

  ];


  return (

    <div>

      <h1 className="page-title">
        Statistics Dashboard
      </h1>

      <p className="page-subtitle">
        Analyze disease prediction trends.
      </p>


      {/* Summary Cards */}

      <div className="stats-cards">

        <div className="stat-card">

          <h2>
            {stats.total_predictions}
          </h2>

          <p>Total Predictions</p>

        </div>


        <div className="stat-card">

          <h2>
            {
              stats.disease_counts
              .PNEUMONIA
            }
          </h2>

          <p>Pneumonia Cases</p>

        </div>


        <div className="stat-card">

          <h2>
            {
              stats.disease_counts
              .TUBERCULOSIS
            }
          </h2>

          <p>Tuberculosis Cases</p>

        </div>


        <div className="stat-card">

          <h2>
            {
              stats.disease_counts
              .NORMAL
            }
          </h2>

          <p>Normal Cases</p>

        </div>

      </div>


      {/* Chart */}

      <div className="chart-container">

        <ResponsiveContainer
          width="100%"
          height={300}
        >

          <BarChart data={chartData}>

            <CartesianGrid
              strokeDasharray="3 3"
            />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="cases"
              fill="#2563eb"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}

export default Statistics;