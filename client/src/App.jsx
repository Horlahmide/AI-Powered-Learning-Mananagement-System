import React from "react";
import Layout from "./components/Layout/Layout";
import PracticeQuizzes from "./components/PracticeQuizzes/PracticeQuizzes";
import ResultsViewer from "./components/ResultsViewer/ResultsViewer";
import Dashboard from "./components/Dashboard/Dashboard";
import Analytics from "./components/Analytics/Analytics";
import UploadContent from "./components/UploadContent/UploadContent";

function App() {
  return (
    <Layout>
      <PracticeQuizzes />
      {/* <UploadContent /> */}
      {/* <ResultsViewer /> */}
      {/* <Dashboard /> */}
      {/* <Analytics /> */}
    </Layout>
  );
}

export default App;
