import React, { useState } from 'react'
import { useStore } from '../store'
import { PlayCircle, FileText, Bot, CheckCircle2 } from 'lucide-react'

export default function Dashboard() {
  const profile = useStore(state => state.profile)
  const [jobs, setJobs] = useState([
    { id: 1, title: 'Senior React Developer', company: 'TechNova', matchScore: 92, status: 'READY' },
    { id: 2, title: 'Full Stack Engineer', company: 'Innovate AI', matchScore: 88, status: 'APPLIED' },
    { id: 3, title: 'Frontend Lead', company: 'Web3 Ventures', matchScore: 85, status: 'GENERATING' },
  ])

  const handleApply = (id: number) => {
    setJobs(jobs.map(j => j.id === id ? { ...j, status: 'APPLIED' } : j))
  }

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Welcome back, {profile?.name?.split(' ')[0]}</h2>
          <p className="text-muted-foreground mt-1">Here is your job application engine overview.</p>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-md font-semibold shadow-md transition-all flex items-center gap-2">
          <Bot className="w-5 h-5" /> Start Automation Loop
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col items-start gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><FileText className="w-6 h-6" /></div>
          <div>
            <h3 className="text-xl font-bold text-foreground">24</h3>
            <p className="text-sm text-muted-foreground font-medium">Resumes Parsed & Tailored</p>
          </div>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col items-start gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-green-100 text-green-600 rounded-lg"><CheckCircle2 className="w-6 h-6" /></div>
          <div>
            <h3 className="text-xl font-bold text-foreground">18</h3>
            <p className="text-sm text-muted-foreground font-medium">Successful Applications</p>
          </div>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col items-start gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-purple-100 text-purple-600 rounded-lg"><PlayCircle className="w-6 h-6" /></div>
          <div>
            <h3 className="text-xl font-bold text-foreground">89%</h3>
            <p className="text-sm text-muted-foreground font-medium">Avg Semantic Match Score</p>
          </div>
        </div>
      </div>

      <div className="mt-10 bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-border bg-muted/30">
          <h3 className="text-xl font-semibold text-foreground">Recent Job Matches</h3>
        </div>
        <div className="divide-y divide-border">
          {jobs.map(job => (
            <div key={job.id} className="p-6 flex items-center justify-between hover:bg-muted/10 transition-colors">
              <div>
                <h4 className="font-bold text-lg text-foreground">{job.title}</h4>
                <p className="text-muted-foreground text-sm">{job.company}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                    {job.matchScore}% Match
                  </span>
                  <span className="text-xs text-muted-foreground">• Semantic SBERT Analysis</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {job.status === 'READY' && (
                  <button onClick={() => handleApply(job.id)} className="bg-primary text-primary-foreground px-4 py-2 rounded font-medium hover:bg-primary/90 transition-colors shadow-sm">
                    Human-in-Loop: Confirm Apply
                  </button>
                )}
                {job.status === 'APPLIED' && (
                  <span className="text-green-600 font-semibold flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Applied</span>
                )}
                {job.status === 'GENERATING' && (
                  <span className="text-amber-600 font-semibold flex items-center gap-1 animate-pulse"><Bot className="w-4 h-4" /> Generating Cover Letter...</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
