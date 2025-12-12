package model

import (
	"errors"

	"golang.org/x/crypto/bcrypt"
)

type User struct {
	UserId    int    `json:"user_id"`
	Name      string `json:"name"`
	FirstName string `json:"first_name"`
	Password  string `json:"password"`
	Email     string `json:"email" gorm:"unique"`
	Phone     string `json:"phone"`
	Role      string `json:"role"`
}
type UserLogin struct {
	Email    string `json:"email" form:"email"`
	PassWord string `json:"pass" form:"pass"`
}

type SignupData struct {
	Password  string `json:"password" form:"password"`
	FirstName string `json:"firstname" form:"firstname"`
	Name      string `json:"name" form:"name"`
	Email     string `json:"email" form:"email"`
	Phone     string `json:"phone" form:"phone"`
}

type Address struct {
	ID        uint   `json:"id"`
	UserID    uint   `json:"user_id"`
	Label     string `json:"label"`
	Street    string `json:"street"`
	City      string `json:"city"`
	State     string `json:"state"`
	IsDefault bool   `json:"is_default"`
}

func (user *User) HashPassword(password string) error {
	bytes, err := bcrypt.GenerateFromPassword([]byte(password), 14)
	if err != nil {
		return err
	}
	user.Password = string(bytes)
	return nil
}
func (user *User) CheckPassword(providedPassword string) (bool, error) {
	err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(providedPassword))
	if err != nil {
		if errors.Is(err, bcrypt.ErrMismatchedHashAndPassword) {
			return false, nil
		}
		return false, err
	}
	return true, nil
}
