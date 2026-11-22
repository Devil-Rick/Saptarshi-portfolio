const tools = ['Python','FastAPI','LiteLLM','Model routing','MCP','A2A','RAG','Milvus','Azure AI Search','Pytest','Docker','Kubernetes','SQL','Pandas','Redis'];
export default function Marquee() {
  return <div className="mq" aria-hidden="true"><div>{[...tools,...tools].map((tool,i) => <span key={i}>{tool}</span>)}</div></div>;
}
