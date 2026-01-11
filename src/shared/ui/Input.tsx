import style from './input.module.scss'

const Input = () => {
  return (
    <div className={style.input_container}>
        <div className={style.search_icon}>
            <img src='/svg/search.svg' alt='search icon' width={16} height={16} />
        </div>
        <input type="text" className={style.input} placeholder='Search for something' />
    </div>
  )
}

export default Input