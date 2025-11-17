# from langchain_ollama import ChatOllama
# from langchain_core.prompts import ChatPromptTemplate
# from langchain_core.runnables import RunnablePassthrough
# from langchain_core.output_parsers import StrOutputParser
# from src.rag.retriever import get_retriever
# from src.rag.prompt import NEWTON_SYSTEM_PROMPT
# from src.config import Config

# llm = ChatOllama(model=Config.OLLAMA_MODEL, base_url=Config.OLLAMA_BASE_URL, temperature=0.7)

# prompt = ChatPromptTemplate.from_messages([
#     ("system", NEWTON_SYSTEM_PROMPT),
#     ("human", "{question}")
# ])

# rag_chain = (
#     {"context": get_retriever(), "question": RunnablePassthrough()}
#     | prompt
#     | llm
#     | StrOutputParser()
# )
# import asyncio
# from langchain_ollama import ChatOllama
# from langchain_core.prompts import ChatPromptTemplate
# from langchain_core.messages import HumanMessage, SystemMessage
# from src.rag.retriever import get_retriever
# from src.rag.prompt import NEWTON_SYSTEM_PROMPT
# from src.config import Config

# llm = ChatOllama(
#     model=Config.OLLAMA_MODEL,
#     base_url=Config.OLLAMA_BASE_URL,
#     temperature=0.0
# )

# prompt = ChatPromptTemplate.from_messages([
#     ("system", NEWTON_SYSTEM_PROMPT),
#     ("human", "{question}")
# ])

# retriever = get_retriever()

# async def build_context(question: str):
#     docs = await retriever.ainvoke(question)
#     return "\n---\n".join(d.page_content for d in docs)

# class RAGChain:
#     async def invoke(self, question: str):
#         # STEP 1: get context
#         context = await build_context(question)

#         # STEP 2: Build messages in correct ChatMessage format
#         messages = [
#             SystemMessage(content=NEWTON_SYSTEM_PROMPT.replace("{context}", context)),
#             HumanMessage(content=question)
#         ]

#         # STEP 3: Run LLM (sync call → move to thread)
#         response = await asyncio.to_thread(llm.invoke, messages)

#         # STEP 4: extract text
#         return response.content

# rag_chain = RAGChain()
import asyncio
from langchain_ollama import ChatOllama
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.messages import SystemMessage, HumanMessage

from src.rag.retriever import get_retriever
from src.rag.prompt import NEWTON_SYSTEM_PROMPT
from src.config import Config


# ──────── NEW 2025 WAY: ChatOllama (recommended for RAG) ────────
llm = ChatOllama(
    model=Config.OLLAMA_MODEL,          # e.g. "llama3.2", "gemma2", "phi3" etc.
    base_url=Config.OLLAMA_BASE_URL,     # usually http://localhost:11434
    temperature=0.1,
    # num_predict=1024,   # optional: max tokens
)


# Prompt template (we will inject context directly into system prompt)
prompt = ChatPromptTemplate.from_messages([
    ("system", NEWTON_SYSTEM_PROMPT),
    ("human", "{question}")
])


# Get retriever (already async-compatible in new LangChain)
retriever = get_retriever()


class RAGChain:
    async def invoke(self, question: str) -> str:
        # Step 1: Retrieve relevant docs (now async in new versions)
        docs = await retriever.ainvoke(question)

        # Step 2: Build context string
        context = "\n\n".join(doc.page_content for doc in docs)

        # Step 3: Inject context into the system prompt
        formatted_system_prompt = NEWTON_SYSTEM_PROMPT.replace("{context}", context)

        # Step 4: Build final messages
        messages = [
            SystemMessage(content=formatted_system_prompt),
            HumanMessage(content=question)
        ]

        # Step 5: Call Ollama (ChatOllama supports async natively)
        response = await llm.ainvoke(messages)

        # Step 6: Return clean string
        return response.content.strip()


# Export single instance for FastAPI
rag_chain = RAGChain()