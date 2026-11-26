import ClipLoader from 'react-spinners/ClipLoader'

const Spinner = () => (
  <div className="flex justify-center py-16" role="status" aria-label="Cargando">
    <ClipLoader color="#064e3b" size={48} />
  </div>
)

export default Spinner
