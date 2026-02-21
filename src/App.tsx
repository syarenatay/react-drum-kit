import { Box } from '@mui/material'
import DrumKit from './components/DrumKit'
import { DrumData } from './constants/DrumData'


function App() {


  return (

    <Box sx={{
      minHeight: "100vh",
      minWidth: "100vw",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundImage: 'url("https://images.pexels.com/photos/2147029/pexels-photo-2147029.jpeg?_gl=1*14jwnmy*_ga*MTE3MDA5Nzk1Ni4xNzcxNjcwOTk1*_ga_8JE65Q40S6*czE3NzE2NzA5OTUkbzEkZzEkdDE3NzE2NzEwNjgkajUwJGwwJGgw")',
      backgroundSize: "cover",
      backgroundPosition: "center"
    }}>

      <DrumKit keys={DrumData} />



    </Box>


  )
}

export default App
