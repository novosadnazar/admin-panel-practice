import { Container } from '@mui/material'
import { Typography } from '@mui/material'

// import { ItemForm } from "./components/ItemForm"
// import { ItemSearch } from "./components/ItemSearch";
// import { ItemsList } from "./Components/ItemsList";
import './App.css'

function App() {


  return (
    <>
      <h1>Admin panel</h1>
       <Container
        maxWidth="sm"
        sx={{
          height: "80vh",
          marginTop: "48px",
        }}
      >
        <Typography variant="h4" gutterBottom>
          Online Shop Admin
        </Typography>

        {/* <ItemForm /> */}

        <Typography variant="h5" sx={{ mt: 4 }}>
          My items
        </Typography>

        {/* <ItemSearch /> */}

        {/* <ItemsList /> */}
      </Container>
    </>
  )
}

export default App
