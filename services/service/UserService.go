package service

import (
	"Website/ShopHUB/services/model"
	"Website/ShopHUB/services/repository"
	"errors"
)

func LoginService(Data model.UserLogin) (model.User, bool, error) {
	if Data.Email == "" || Data.PassWord == "" {
		var err = errors.New("email or password is invalid")
		return model.User{}, false, err
	}

	UserData, isAuthen, err := repository.LoginRepo(Data)

	if err != nil {
		return model.User{}, false, err
	}

	return UserData, isAuthen, nil

}

func SignUpService(Data model.SignupData) error {
	var newUser model.User
	newUser.FirstName = Data.FirstName
	newUser.Role = "guest"
	newUser.Name = Data.Name
	newUser.Email = Data.Email
	newUser.Phone = Data.Phone
	err := newUser.HashPassword(Data.Password)
	if err != nil {
		return err
	}

	err = repository.SignUpRepo(newUser)
	if err != nil {
		return err
	}
	return nil
}

func GetUserByEmail(email string) (model.User, error) {
	user, err := repository.GetUserByEmailRepo(email)
	if err != nil {
		return model.User{}, err
	}
	return user, nil

}

func GetAddressesByUserID(userID uint) ([]model.Address, error) {
	addresses, err := repository.GetAddressesByUserIDRepo(userID)
	if err != nil {
		return nil, err
	}
	return addresses, nil
}
