import {
  Flex,
  Heading,
  Icon,
  Text
} from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import {
  Button,
  Card,
  Col,
  Form,
  Layout,
  Row,
  Spin
} from "antd";
import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { NavLink, useNavigate } from "react-router-dom";
import signinbg from "../assets/images/logoUB.png";
import { HSeparator } from "../components/layout/separator/Separator";
import { AuthenticationContext } from "../context/AuthenticationContext";
import storageService from "../services/storageService";
import { login, loginGoogle } from "../store/api/apiAuthentication";
import ButtonText from "../ui/ButtonText";
import { LoginButton } from "../ui/custom/Button/Button";
import { CustomFormItemLogin } from "../ui/custom/Form/InputItem/CustomFormItem";

const { Footer, Content } = Layout;

function SignIn({ onLogin }) {
  const [data, setData] = useState({
    userName: "",
    password: "",
  });
  const { googleSignIn, logout, user, error, setError, idToken } = useContext(AuthenticationContext);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingGoogle, setIsLoadingGoogle] = useState(false);
  const [name, setName] = useState(storageService.getNameLogin());
  const dataLoginGoogle = {
    idToken: idToken
  };
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: async () => {
      try {
        await login(data)
          .then((response) => {
            if (response.data.role) {
              setIsLoading(false);
              setName(response.data.user.name);
              onLogin(response.data.role);

              storageService.setAccessToken(response.data.jwt);
              storageService.setRoleLogin(response.data.role);
              storageService.setNameLogin(response.data.user.name);
              storageService.setLoginId(response.data.user.userId);
              storageService.setAvatarLogin(response.data.user.avatar);

              navigate('/dashboard');
              toast.success("Đăng nhập thành công");
            }
            else {
              setIsLoading(false);
            }
          })
          .catch((error) => {
            toast.error(error.response.data);
            setIsLoading(false);
          })
      }
      catch (error) {
        console.log(error);
      }
    }
  });

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await form.validateFields();
      setIsLoading(true);
      await loginMutation.mutateAsync();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  //Hàm handle lúc người dùng login bằng google
  const handleSignInGoogle = async (dataLoginGoogle) => {
    try {
      setIsLoadingGoogle(true);
      await loginGoogle(dataLoginGoogle)
        .then((response) => {
          if (response.data.role) {
            setIsLoadingGoogle(false);
            setName(response.data.user.name);
            onLogin(response.data.role);

            storageService.setAccessToken(response.data.jwt);
            storageService.setRoleLogin(response.data.role);
            storageService.setNameLogin(response.data.user.name);
            storageService.setLoginId(response.data.user.userId);
            storageService.setAvatarLogin(response.data.user.avatar);

            navigate('/dashboard');
            toast.success("Đăng nhập thành công");
          }
          else {
            setIsLoadingGoogle(false);
          }
        })
        .catch((error) => {
          toast.error(error.response.data);
          setIsLoadingGoogle(false);
        })
    }
    catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (error) {
      navigate("/sign-in");
      setError(null);
    }

    if (user) {
      handleSignInGoogle(dataLoginGoogle);
      handleSignOut();
    }

  }, [error, user]);


  const handleSignOut = async () => {
    try {
      await logout();
    } catch (error) {
      console.log(error);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await googleSignIn();
    } catch (error) {
      console.log(error);
    }
  };

  const onLogout = () => {
    storageService.removeAccessToken();
    storageService.removeRoleLogin();
    storageService.removeNameLogin();
    storageService.removeLoginId();
    storageService.removeAvatarLogin();
    setName(null);
  };

  return (
    <>
      <Layout className="layout-default layout-signin">
        <Card className="signin-card-background">
          <Content className="signin-content">
            <Row className={`signin-row ${name ? "signin-row-authenticated" : ""}`}>
              {name !== null && (
                <>
                  <div className="sign-img">
                    <img src={signinbg} alt="" />
                  </div>
                  <div className="btn-logout-setting">
                    <p className="p-welcome-authenticated">Chào mừng {name}</p>
                    <div className="btn-logout-div">
                      <ButtonText onClick={() => navigate('/dashboard')}>&larr; Quay lại</ButtonText>
                      <Button className="btn-logout-authenticated" type="primary" danger onClick={onLogout}>Đăng xuất</Button>
                    </div>
                  </div>
                </>
              )}

              {name === null && (

                <Col className="signin-form-login">
                  <div className="sign-img">
                    <img src={signinbg} alt="" />
                  </div>
                  <div>
                    <Heading className="header-login" fontSize='36px'>
                      Đăng nhập
                    </Heading>
                  </div>
                  <div>
                    <Form
                      form={form}
                      onSubmit={handleLogin}
                      layout="vertical"
                      className="row-col"
                    >
                      <CustomFormItemLogin
                        name="userName"
                        label="Tài khoản"
                        rules={[
                          {
                            required: true,
                            message: "Vui lòng nhập tên tài khoản !"
                          },
                          {
                            trigger: "onChange",
                            validator: (_, value) => {
                              if (value && value.trim().length < 1) {
                                return Promise.reject(new Error("Vui lòng nhập tên tài khoản !"));
                              }
                              return Promise.resolve();
                            }
                          }
                        ]}
                        type="text"
                        placeholder="Hãy điền tên tài khoản..."
                        onChange={e => setData({ ...data, userName: e.target.value.replace(/\s/g, '') })}
                        disabled={isLoading || isLoadingGoogle}
                      />
                      <CustomFormItemLogin
                        name="password"
                        label="Mật khẩu"
                        rules={[
                          {
                            required: true,
                            message: "Vui lòng nhập mật khẩu !"
                          }
                        ]}
                        type="password"
                        placeholder="Hãy điền mật khẩu..."
                        onChange={e => setData({ ...data, password: e.target.value })}
                        disabled={isLoading || isLoadingGoogle}
                        pass={true}
                      />

                      <Flex
                        flexDirection='column'
                        justifyContent='center'
                        alignItems='end'
                        maxW='100%'
                      >
                        <Text style={{ fontWeight: 600 }} fontSize='13px'>
                          Bạn chưa có tài khoản?
                          <NavLink to='/sign-up'>
                            <Text
                              color="#506690"
                              as='span'
                              ms='5px'
                              fontWeight='600'>
                              Tạo tài khoản mới
                            </Text>
                          </NavLink>
                        </Text>
                      </Flex>

                      <LoginButton
                        isLoading={isLoading}
                        onClick={handleLogin}
                        label="Đăng nhập"
                        disabled={isLoading || isLoadingGoogle}
                      />
                    </Form>
                  </div>

                  <Flex key='flex-2' align='center' mb='25px'>
                    <HSeparator />
                    <Text color='black' mx='14px' marginTop='10px'>
                      Hoặc
                    </Text>
                    <HSeparator />
                  </Flex>

                  <Flex
                    key='flex-3'
                    direction='column'
                    borderradius='15px'
                  >
                    <Button
                      style={{ backgroundColor: "#F0F8FF" }}
                      onClick={handleGoogleSignIn}
                      disabled={isLoadingGoogle || isLoading}
                    >
                      <Icon as={FcGoogle} w='20px' h='20px' me='10px' />
                      {isLoadingGoogle ? <Spin /> : 'Đăng Nhập với Google'}
                    </Button>
                  </Flex>

                </Col>
              )}
            </Row>
          </Content >
        </Card>
        <Footer>
          <p className="copyright">
            Capstone Website Unibean
          </p>
        </Footer>
      </Layout >
    </>
  );
}

export default SignIn;
