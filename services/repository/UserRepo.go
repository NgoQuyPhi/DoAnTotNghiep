package repository

import (
	"Website/ShopHUB/services/config"
	"Website/ShopHUB/services/model"
)

func LoginRepo(Data model.UserLogin) (model.User, bool, error) {
	var UserData model.User

	err := config.DB.Where("email = ?", Data.Email).First(&UserData).Error

	if err != nil {
		return model.User{}, false, err
	}

	var isLogin bool

	isLogin, err = UserData.CheckPassword(Data.PassWord)

	if err != nil {
		return model.User{}, false, err
	}

	if !isLogin {
		return model.User{}, false, err
	}

	return UserData, true, nil
}

func SignUpRepo(Data model.User) error {
	err := config.DB.Create(&Data).Error
	if err != nil {
		return err
	}
	return nil
}

func GetUserByEmailRepo(email string) (model.User, error) {
	var user model.User
	err := config.DB.Where("email = ?", email).First(&user).Error
	if err != nil {
		return model.User{}, err
	}
	return user, nil
}

func GetAddressesByUserIDRepo(userID uint) ([]model.Address, error) {
	var addresses []model.Address
	err := config.DB.Table("adresses").Where("user_id = ?", userID).Find(&addresses).Error
	if err != nil {
		return nil, err
	}
	return addresses, nil
}
