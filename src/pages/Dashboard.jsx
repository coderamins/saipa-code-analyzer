import UploadPanel from "../components/UploadPanel";
import AnalysisSummary from "../components/AnalysisSummary";
import IssueTable from "../components/IssueTable";
import IssueChart from "../components/IssueChart";
import DashboardCards from "../components/DashboardCards";
import CodeAnalyzer from "../components/CodeAnalyzer";
import TopProjects from "../components/TopProjects";

export default function Dashboard() {
    const fakeIssues = [
        { file: "Services/UserService.cs", line: 32, rule: "SYP001", message: "نام متد با حرف کوچک شروع شده است." },
        { file: "Controllers/OrderController.cs", line: 87, rule: "SYP002", message: "کلاس بیش از ۳۰۰ خط دارد." },
        { file: "Repositories/UserRepo.cs", line: 12, rule: "SYP001", message: "نام متد با حرف کوچک شروع شده است." },
    ];

    const issueData = [
        { name: "SYP001", value: 21 },
        { name: "SYP002", value: 10 },
    ];

    return (
        <div className="grid gap-6">
            <DashboardCards />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <TopProjects />
                <UploadPanel />
                <IssueChart data={issueData} />
            </div>
            <AnalysisSummary score={92} totalIssues={fakeIssues.length} />
            
            <IssueTable issues={fakeIssues} />
            <CodeAnalyzer />
        </div>
    );
}
