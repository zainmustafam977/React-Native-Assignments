/**
 * Typed navigation params for the whole app.
 *
 * @format
 */

export type UserParams = {
  userName: string;
  identifier: string;
};

export type RootStackParamList = {
  Welcome: undefined;
  SignIn: undefined;
  SignUp: undefined;
  Main: UserParams;
};

export type MainTabParamList = {
  Home: UserParams;
  Profile: UserParams;
  Settings: undefined;
  About: undefined;
};
