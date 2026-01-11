import { USER_AVATAR_PATH } from "../../const/const"

const UserAvatar = () => {
  return (
    <div>
        <img src={USER_AVATAR_PATH} alt="User Avatar" width={35} height={35} />
    </div>
  )
}

export default UserAvatar