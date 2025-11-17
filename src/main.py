from src.rag.chain import rag_chain

print("Sir Isaac Newton is online. Ask away (type 'exit' to quit):")

while True:
    query = input("\nYou: ")
    if query.lower() in ['exit', 'quit']:
        break
    
    print("Newton:", rag_chain.invoke(query))