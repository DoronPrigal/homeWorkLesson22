import { useEffect } from 'react'

type ChildProps = {
    userName: string
}
const Child = ({ userName }: ChildProps) => {
    

    useEffect(() => {
        //[] - כאשר המערך תלויים ריק, הקוד יוזרק וירוץ רק בלידה הראשונית של הקומפוננט 
    }, [])

    useEffect(() => {
        // console.log('הקומפוננט השתנה בגלל שיש לו יוזרניים במערך התלויים ')
        // [userName] - כל משתנה שנשים כאן, במערך התלויים, יגרום ליוז אפקט לרוץ, כל פעם שאותו משתנה משתנה  - הקוד רץ גם בלידה הראשונית, וגם בהתאם לכל שינוי של משתנה אשר נמצא במערך התלויים שלו 
    }, [userName])

    useEffect(()=>{
        // console.log("הקומפוננט התרנדר")
    })

    return <>
        <h3>Child</h3>
        <p>Hello {userName}</p>
    </>
}

export default Child