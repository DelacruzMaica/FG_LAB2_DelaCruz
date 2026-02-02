
import './App.css'

function App() {
  let studentName: string = "Maica Margarette L. Dela Cruz";
  let age: number = 19;
  let course: string = "Bachelor of Science in Information Technology";
  const enrolledTitle: String = "CURRENT STATUS:"
  const isEnrolled: boolean = true;
  const subTitle: String = "SUBJECT ENROLLED"
  const subjects: String []= ["Networking and Communication", 
                              "Introduction to Applications Development and Emerging Technologies", 
                              "Database Manangement abd Web System",
                              "Ethics",
                              "Object-Oriented Programming with Flask"];
  const codeTitle: String = "SUBJECT CODE AND TEACHER"
  const codeSubject = [
    {ID: 1, code:" NETCOM1", teacher:" Lolita Narag"},
    {ID: 2, code:" APTECH1", teacher:" Benny Pio"},
    {ID: 3, code:" DBMWEB1", teacher:" Jeremy Ebreo"},
    {ID: 4, code:" ITETHC1", teacher:" Joana Pascual"},
    {ID: 5, code:" PROPHY2", teacher:" Ron Manangan"}
  ]
  return (
    <>
      <h1>{studentName}</h1>
      <p>Age: {age}</p>
      <p>Course: {course}</p>
      <h2>{enrolledTitle}</h2>
      <p>{isEnrolled ? "Student is enrolled" : "Student is not enrolled"}</p>
      <h2>{subTitle}</h2>
      <ul>
          {subjects.map((subject, index) => (
          <li key={index}>{subject}</li>
          ))}
      </ul>
      <h2>{codeTitle}</h2>
      <ul>
          {codeSubject.map((codeSubject, index) =>(
          <li key={index}>{codeSubject.ID},{codeSubject.code},{codeSubject.teacher}</li>
          ))}
      </ul>
    </>
  )
}

export default App
