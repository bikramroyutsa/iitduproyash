import type { Course } from "@/lib/types";

export const ooc2Course: Course = {
  slug: "ooc-2",
  code: "SE 306",
  title: "Object Oriented Concepts II",
  shortTitle: "OOC II",
  description:
    "OOP fundamentals, reflection, generics, custom exceptions, Java I/O, collections, serialization, concurrency, and OOD refactoring (14 Batch syllabus).",
  semesterNumber: 3,
  badge: "Not in current syllabus",
  topics: [
    {
      id: "oop-concepts-and-reflection",
      title: "OOP Principles, Static, Multiple Inheritance & Reflection",
      description: "Static main, multiple inheritance, coupling & cohesion, and Java Reflection.",
      questions: [
        {
          id: "ooc2-2023-1a",
          text: "i. Having static methods is often considered a violation of OOP. If so, why the `main` method is static? Explain.\nii. Is it a good idea to support multiple inheritance in OOP? Justify your answer.",
          year: 2023,
          batch: "14 Batch",
          exam: "Final",
          marks: "2+2",
          originalRef: "1(a)",
        },
        {
          id: "ooc2-2023-1b",
          text: "Reflection is a very powerful feature in OOP since it helps you analyze the source code and identify different code entities. Following the concept, write a Java program to identify **method calls** and **fields** in a class.",
          year: 2023,
          batch: "14 Batch",
          exam: "Final",
          marks: 6,
          originalRef: "1(b)",
        },
        {
          id: "ooc2-2023-4b",
          text: "What do you understand by Coupling and Cohesion? How are they related to OOP?",
          year: 2023,
          batch: "14 Batch",
          exam: "Final",
          marks: 3,
          originalRef: "4(b)",
        },
      ],
    },
    {
      id: "generics-and-collections",
      title: "Generics & Collection Framework",
      description: "Java Generics, custom MIFO data structure, and generic HashMap.",
      questions: [
        {
          id: "ooc2-2023-2a",
          text: "What are Generics? Give an example code demonstrating Generics.",
          year: 2023,
          batch: "14 Batch",
          exam: "Final",
          marks: 4,
          originalRef: "2(a)",
        },
        {
          id: "ooc2-2023-4a",
          text: "You know the FIFO and LIFO data structures that are available in the Collection Framework, often called as Queue and Stack, respectively. Now, write a program for another data structure **MIFO (Middle in and First Out)** following the concepts of Collection Framework and Generics. Your program will just perform add, delete, and update operations.",
          year: 2023,
          batch: "14 Batch",
          exam: "Final",
          marks: 7,
          originalRef: "4(a)",
        },
        {
          id: "ooc2-2023-6a",
          text: "Define and declare generic `HashMap` class. Using `HashMap` write a code where Account Balances are mapped with Account Name.",
          year: 2023,
          batch: "14 Batch",
          exam: "Final",
          marks: 4,
          originalRef: "6(a)",
        },
      ],
    },
    {
      id: "exceptions-and-assertions",
      title: "Exception Handling & Assertions",
      description: "Custom exceptions, try-finally execution output, and Java assert.",
      questions: [
        {
          id: "ooc2-2023-2b",
          text: "Exceptions are usually handled to avoid abnormal termination of a program, and it is considered a good practice. However, sometimes built-in exceptions are not enough to handle all the cases while developing real-life software systems. How will you write your own custom exception classes for the following cases using Java?\n\n• Case 1: if a variable is a prime number, an exception will be thrown\n• Case 2: if a string variable contains `\"null\"`, an exception will be thrown.",
          year: 2023,
          batch: "14 Batch",
          exam: "Final",
          marks: 6,
          originalRef: "2(b)",
        },
        {
          id: "ooc2-2023-3b",
          text: "Why `assert` is important in Java? How can you enable or disable `assert`? Demonstrate with example codes.",
          year: 2023,
          batch: "14 Batch",
          exam: "Final",
          marks: 4,
          originalRef: "3(b)",
        },
        {
          id: "ooc2-2023-6c",
          text: "Find the output of the following program:",
          code: `public class Foo
{
    public static void main(String[] args) throws Exception
    {
        try
        {
            throw new Exception();
        }
        finally
        {
            System.out.println("Finally");
        }
    }
}`,
          year: 2023,
          batch: "14 Batch",
          exam: "Final",
          marks: 3,
          originalRef: "6(c)",
        },
      ],
    },
    {
      id: "io-serialization-and-threads",
      title: "File I/O, Strings, Serialization & Multithreading",
      description: "BufferedReader vs StreamReader, StringTokenizer, serialization, producer-consumer, and Runnable threads.",
      questions: [
        {
          id: "ooc2-2023-3a",
          text: "What is the difference between `BufferReader` and `StreamReader`? Write a Java program following OO File concept which will be able to explore files and folders, identify the file names, and calculate the number of files in a folder.",
          year: 2023,
          batch: "14 Batch",
          exam: "Final",
          marks: "1+5",
          originalRef: "3(a)",
        },
        {
          id: "ooc2-2023-5a",
          text: "Demonstrate String Tokenizing using an example code. What is serialization? Give a demo code showing serialization.",
          year: 2023,
          batch: "14 Batch",
          exam: "Final",
          marks: 6,
          originalRef: "5(a)",
        },
        {
          id: "ooc2-2023-5b",
          text: "What is the producer-consumer problem? How will you handle it following OOC? Explain.",
          year: 2023,
          batch: "14 Batch",
          exam: "Final",
          marks: 4,
          originalRef: "5(b)",
        },
        {
          id: "ooc2-2023-6b",
          text: "Write the suitable code in the \"Missing code?\" block to start the thread.",
          code: `class X implements Runnable
{
    public static void main(String args[])
    {
        /* Missing code? */
    }
    public void run() {}
}`,
          year: 2023,
          batch: "14 Batch",
          exam: "Final",
          marks: 3,
          originalRef: "6(b)",
        },
      ],
    },
    {
      id: "ood-refactoring",
      title: "Object Oriented Design (OOD) Refactoring",
      description: "Identifying OOD principle violations and refactoring legacy code.",
      questions: [
        {
          id: "ooc2-2023-7",
          text: "Consider the following code snippet. Now, rewrite the code following Object Oriented Design (OOD) principles. You should identify the code fragments (for example, fields and methods) where OOD principles are violated.",
          code: `public class hello {

    private static final String INDEX_DIR =
        "G://plagiarism/lucene6index";
    BengaliAnalyzer standardAnalyzer = new BengaliAnalyzer();

    public ResponseEntity<String> get() {
        return ResponseEntity.ok("Hello World!");
    }

    public String store(@RequestBody String str_data_obj) throws
        IOException, ParseException, Exception {
        //System.out.println(fullName);
        //return "Hello " + fullName;

        //Directory index = new RAMDirectory();

        JSONObject obj = new JSONObject(str_data_obj);
        String str_data = obj.getString("text");
        String type = obj.getString("type");
        String GUID = obj.getString("GUID");
        System.out.println("Name: " + str_data + "\\n");

        FSDirectory index = FSDirectory.open(Paths.get(INDEX_DIR));
        IndexWriterConfig config = new
            IndexWriterConfig(standardAnalyzer);
        IndexWriter indexWriter = new IndexWriter(index, config);

        Document docs = createDocument(str_data, GUID, type);

        //Let's clean everything first
        //indexWriter.deleteAll();

        indexWriter.addDocument(docs);
        indexWriter.commit();
        indexWriter.close();

        return "Successfully Indexed";
    }

    public String search(String str_data_obj) throws IOException,
        ParseException, Exception {
        JSONObject object = new JSONObject(str_data_obj);
        String query_str_data = object.getString("text");
        String top_s = object.getString("top");
        int top = Integer.parseInt(top_s);

        IndexSearcher searcher = createSearcher();

        //Search
        String[] query_data = query_str_data.split("\\|");

        JSONObject obj_all = new JSONObject();
        JSONArray id_check = new JSONArray();
        JSONArray jsonArray_all = new JSONArray();
        int i = 0;
        for (String query : query_data) {
            TopDocs foundDocs = search_doc(query, searcher, top);
            System.out.println("Total Results :: " +
                foundDocs.totalHits);
            String id = "";
            String type = "file";
            String value = "";
            float score;
            JSONObject obj = new JSONObject();
            JSONArray jsonArray = new JSONArray();
            boolean flag = false;
            {
                for (ScoreDoc sd : foundDocs.scoreDocs) {
                    Document d = searcher.doc(sd.doc);
                    id = d.get("id");
                    type = d.get("type");
                    value = d.get("value");
                    score = sd.score;
                    if (!id_check.toString().contains(id)) {
                        flag = true;
                        JSONObject jsonObject = new JSONObject();
                        jsonObject.put("query", query);
                        jsonObject.put("id", id);
                        jsonObject.put("type", type);
                        jsonObject.put("value", value);
                        jsonObject.put("score", score);
                        jsonArray.put(jsonObject);

                        id_check.put(id);
                    }
                }
                if (flag) {
                    i++;
                    jsonArray_all.put(jsonArray);
                    obj_all.put("data", jsonArray_all);
                }
            }
        }
        obj_all.put("counter", i);
        return obj_all.toString();
    }

    private static Document createDocument(String str_data, String
        GUID, String type) {
        Document document = new Document();
        document.add(new TextField("id", GUID, Field.Store.YES));
        document.add(new TextField("type", type, Field.Store.YES));
        document.add(new TextField("value", str_data,
            Field.Store.YES));
        return document;
    }

    private static TopDocs search_doc(String firstName,
        IndexSearcher searcher, int top) throws Exception {
        BengaliAnalyzer standardAnalyzer = new BengaliAnalyzer();
        BooleanQuery.setMaxClauseCount(543500);
        QueryParser qp = new QueryParser("value",
            standardAnalyzer);
        Query firstNameQuery =
            qp.parse(QueryParser.escape(firstName));
        TopDocs hits = searcher.search(firstNameQuery, top);
        return hits;
    }

    private static IndexSearcher createSearcher() throws
        IOException {
        Directory dir = FSDirectory.open(Paths.get(INDEX_DIR));
        IndexReader reader = DirectoryReader.open(dir);
        IndexSearcher searcher = new IndexSearcher(reader);
        return searcher;
    }
}`,
          year: 2023,
          batch: "14 Batch",
          exam: "Final",
          marks: 10,
          originalRef: "7",
        },
      ],
    },
  ],
};
