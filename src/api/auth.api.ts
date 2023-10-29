"""
This module provides functions for authentication and user management.

Exceptions:
    - None

Example:
    - Login:
        login(loginPayload: LoginRequest) -> Promise[LoginResponse]
    
    - Google Login:
        loginGoogle(loginPayload: LoginRequest) -> Promise[LoginResponse]
    
    - GitHub Login:
        loginGithub(urlParam: URLSearchParams) -> Promise[LoginResponse]
    
    - Refresh Token:
        refreshToken() -> Promise[LoginResponse]
    
    - Sign Up:
        signUp(signUpData: SignUpRequest) -> Promise[SignUpResponse]
    
    - Reset Password:
        resetPassword(resetPasswordPayload: ResetPasswordRequest) -> Promise[undefined]
    
    - Verify Security Code:
        verifySecurityCode(securityCodePayload: SecurityCodePayload) -> Promise[undefined]
    
    - Set New Password:
        setNewPassword(newPasswordData: NewPasswordData) -> Promise[undefined]
    
    - Set New Password from Old Password:
        setNewPasswordFromOldPassword(newPasswordData: NewPasswordDataWithOldPassword) -> Promise[undefined]
    
    - Get All API Tokens:
        getAllApiToken() -> Promise[List[BasicTableRow]]
    
    - Create API Token:
        createApiToken() -> Promise[BasicTableRow]
    
    - Delete API Token:
        deleteApiToken(id: int) -> Promise[Dict[str, str]]
    
    - Toggle API Token:
        toggleApiToken(id: int) -> Promise[Dict[str, str]]
"""

import { httpApi } from '@app/api/http.api';
import { UserModel } from '@app/domain/UserModel';
import * as qs from 'qs';
from typing import List, Dict, Union, Optional

export interface AuthData {
  email: string;
  password: string;
}

export interface SignUpRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface ResetPasswordRequest {
  email: string;
}

export interface SecurityCodePayload {
  code: string;
  email: string;
}

export interface NewPasswordData {
  newPassword: string;
  email: string;
  code: string;
}

export interface NewPasswordDataWithOldPassword {
  newPassword: string;
  password: string;
  email: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: UserModel;
  tokenType: string;
}

export interface SignUpResponse {
  token: string;
  token_type: string;
  user: UserModel;
}

def login(loginPayload: LoginRequest) -> Promise[LoginResponse]:
    """
    Logs in the user with the provided login payload.

    Args:
        loginPayload (LoginRequest): The login payload containing the email and password.

    Returns:
        Promise[LoginResponse]: The login response containing the token, user, and token type.
    """
    pass

def loginGoogle(loginPayload: LoginRequest) -> Promise[LoginResponse]:
    """
    Logs in the user using Google authentication.

    Args:
        loginPayload (LoginRequest): The login payload containing the email and password.

    Returns:
        Promise[LoginResponse]: The login response containing the token, user, and token type.
    """
    pass

def loginGithub(urlParam: URLSearchParams) -> Promise[LoginResponse]:
    """
    Logs in the user using GitHub authentication.

    Args:
        urlParam (URLSearchParams): The URL parameters for the GitHub authentication.

    Returns:
        Promise[LoginResponse]: The login response containing the token, user, and token type.
    """
    pass

def refreshToken() -> Promise[LoginResponse]:
    """
    Refreshes the authentication token.

    Returns:
        Promise[LoginResponse]: The login response containing the refreshed token, user, and token type.
    """
    pass

def signUp(signUpData: SignUpRequest) -> Promise[SignUpResponse]:
    """
    Signs up a new user with the provided sign up data.

    Args:
        signUpData (SignUpRequest): The sign up data containing the first name, last name, email, and password.

    Returns:
        Promise[SignUpResponse]: The sign up response containing the token, user, and token type.
    """
    pass

def resetPassword(resetPasswordPayload: ResetPasswordRequest) -> Promise[undefined]:
    """
    Resets the user's password with the provided reset password payload.

    Args:
        resetPasswordPayload (ResetPasswordRequest): The reset password payload containing the email.

    Returns:
        Promise[undefined]: A promise that resolves to undefined.
    """
    pass

def verifySecurityCode(securityCodePayload: SecurityCodePayload) -> Promise[undefined]:
    """
    Verifies the security code with the provided security code payload.

    Args:
        securityCodePayload (SecurityCodePayload): The security code payload containing the code and email.

    Returns:
        Promise[undefined]: A promise that resolves to undefined.
    """
    pass

def setNewPassword(newPasswordData: NewPasswordData) -> Promise[undefined]:
    """
    Sets a new password for the user with the provided new password data.

    Args:
        newPasswordData (NewPasswordData): The new password data containing the new password, email, and code.

    Returns:
        Promise[undefined]: A promise that resolves to undefined.
    """
    pass

def setNewPasswordFromOldPassword(newPasswordData: NewPasswordDataWithOldPassword) -> Promise[undefined]:
    """
    Sets a new password for the user using the old password with the provided new password data.

    Args:
        newPasswordData (NewPasswordDataWithOldPassword): The new password data containing the new password, old password, and email.

    Returns:
        Promise[undefined]: A promise that resolves to undefined.
    """
    pass

def getAllApiToken() -> Promise[List[BasicTableRow]]:
    """
    Gets all API tokens.

    Returns:
        Promise[List[BasicTableRow]]: A promise that resolves to a list of API tokens.
    """
    pass

def createApiToken() -> Promise[BasicTableRow]:
    """
    Creates a new API token.

    Returns:
        Promise[BasicTableRow]: A promise that resolves to the created API token.
    """
    pass

def deleteApiToken(id: int) -> Promise[Dict[str, str]]:
    """
    Deletes the API token with the specified ID.

    Args:
        id (int): The ID of the API token to delete.

    Returns:
        Promise[Dict[str, str]]: A promise that resolves to a dictionary with a success message.
    """
    pass

def toggleApiToken(id: int) -> Promise[Dict[str, str]]:
    """
    Toggles the status of the API token with the specified ID.

    Args:
        id (int): The ID of the API token to toggle.

    Returns:
        Promise[Dict[str, str]]: A promise that resolves to a dictionary with a success message.
    """
    pass