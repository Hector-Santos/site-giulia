/* eslint-disable @typescript-eslint/no-explicit-any */
// AddressAndPhoneForm.jsx
import React, { useEffect, useState } from 'react';
import { FieldError, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '../Input/Input';
import { userDataFormSchema } from '../../zodSchemas/userDataFormSchema';
import * as Styled from './UserDataForm.styles';
import { useQuery } from 'react-query';
import { translateCep } from '../../services/cep/cep-translation-service';
import { validaCep } from '../../services/cep/cep-validation-service';
import useScreenWidth from '../CustomHooks/ScreenWidith';
import { updateUser } from '../../services/user/updateUserService';
import { useAuth } from '../../context/auth/AuthProvider';
import { getUserById } from '../../services/user/getUserByIdService';
import { UserData } from '../../types/userTypes';
import { Spinner } from '../../styles/spinner';

const UserDataForm = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    watch,
    setError,
    clearErrors,
    reset,
  } = useForm({
    resolver: zodResolver(userDataFormSchema),
    mode: 'onBlur',
    reValidateMode: 'onBlur',
  });
  const [isCepValid, setIsCepValid] = useState(false);
  const cepValue = watch('postal_code');
  const [isStreetDisabled, setIsStreetDisabled] = useState(false);
  const [isLocalityDisabled, setIsLocalityDisabled] = useState(false);
  const { idToken, user } = useAuth();
  const id = user?.uid ?? '';
  const token = idToken ?? '';
  const screenWidth = useScreenWidth();
  const isDesktop = screenWidth > 500;

  const { isLoading, data } = useQuery(
    ['userData', id],
    () => getUserById(id, token),
    {
      enabled: !!idToken && !!user?.uid,
      onSuccess: (data) => {
        data.address &&
          data.phone &&
          reset({
            postal_code: data.address.postal_code,
            region_code: data.address.region_code,
            city: data.address.city,
            locality: data.address.locality,
            street: data.address.street,
            number: data.address.number,
            complement: data.address.complement,
            area: data.phone.area,
            phone_number: data.phone.number,
            cpf: data.cpf,
            name: data.name,
          });
      },
    }
  );

  useEffect(() => {
    const validateAndSetCep = async () => {
      const isValid = await validaCep(cepValue);
      setIsCepValid(isValid);
    };

    const cepRegex = /^\d{8}$/;

    if (cepRegex.test(cepValue)) {
      setIsStreetDisabled(false);
      setIsLocalityDisabled(false);
      validateAndSetCep();
    } else {
      setIsCepValid(false); // Ensure it's set to false if CEP doesn't meet basic length requirement
    }
  }, [cepValue]);

  useQuery(['translatedCep', cepValue], () => translateCep(cepValue), {
    enabled: isCepValid,
    retry: false,
    onSuccess: (data: any) => {
      handleAutoFill(data);
    },
    onError: () => {
      if (errors.postal_code) {
        setError('postal_code', { type: 'manual', message: 'CEP Inválido' });
      }
    },
  });

  const handleAutoFill = (data: any) => {
    setValue('city', data.localidade);
    clearErrors('city');
    setValue('region_code', data.uf);
    clearErrors('region_code');
    if (data.logradouro) {
      setValue('street', data.logradouro);
      clearErrors('street');
      setIsStreetDisabled(true);
    }
    if (data.bairro) {
      setValue('locality', data.bairro);
      clearErrors('locality');
      setIsLocalityDisabled(true);
    }
    clearErrors('postal_code');
  };

  const onSubmit = async (data: any) => {
    const formData = new FormData();

    const address = {
      postal_code: data.postal_code,
      region_code: data.region_code,
      city: data.city,
      locality: data.locality,
      street: data.street,
      number: data.number,
      complement: data.complement,
    };
    formData.append('address', JSON.stringify(address));

    // Create a phone object and append it as a JSON string
    const phone = {
      area: data.area,
      number: data.phone_number,
    };
    formData.append('phone', JSON.stringify(phone));
    formData.append('cpf', data.cpf);
    formData.append('name', data.name);
    if (!idToken || !user) {
      return;
    }
    await updateUser(user.uid, idToken, formData)
      .then((res) => {
        alert('Usuário atualizado com sucesso!');
        return res;
      })
      .catch((err) => {
        throw new Error(err.message);
      });
  };

  if (!data || isLoading) {
    return (
      <div
        style={{
          width: '100%',
          height: '335px',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <Spinner
          style={{
            alignSelf: 'center',
            justifySelf: 'center',
            marginTop: '0px',
          }}
        />
      </div>
    );
  } else {
    return (
      <>
        {isDesktop ? (
          <Styled.Form onSubmit={handleSubmit(onSubmit)}>
            <Styled.Frame>
              <Input
                placeholder="Nome"
                {...register('name')}
                error={errors.name as FieldError}
                style={{ minWidth: '65%' }}
                disabled={false}
              />
              <Input
                placeholder="CPF"
                {...register('cpf')}
                error={errors.cpf as FieldError}
                disabled={false}
              />
            </Styled.Frame>
            <Styled.Frame>
              <Input
                placeholder="CEP"
                {...register('postal_code')}
                error={errors.postal_code as FieldError}
              />
              <Input
                placeholder="UF"
                {...register('region_code')}
                style={{ width: '70px', flex: 'none' }}
                disabled={true}
              />
              <Input
                placeholder="Cidade"
                {...register('city')}
                error={errors.city as FieldError}
                disabled={true}
              />
            </Styled.Frame>
            <Styled.Frame>
              <Input
                placeholder="Bairro"
                {...register('locality')}
                error={errors.locality as FieldError}
                disabled={isLocalityDisabled}
              />
              <Input
                placeholder="Rua"
                {...register('street')}
                error={errors.street as FieldError}
                disabled={isStreetDisabled}
              />
            </Styled.Frame>
            <Styled.Frame>
              <Input
                placeholder="Número"
                {...register('number')}
                error={errors.number as FieldError}
                style={{ width: '100px', flex: 'none' }}
              />
              <Input
                placeholder="Complemento"
                {...register('complement')}
                error={errors.complement as FieldError}
              />
            </Styled.Frame>
            <Styled.Frame>
              <Input
                placeholder="DDD"
                {...register('area')}
                error={errors.area as FieldError}
                style={{ width: '100px', flex: 'none' }}
              />
              <Input
                placeholder="Telefone"
                {...register('phone_number')}
                error={errors.phone_number as FieldError}
              />
            </Styled.Frame>
            <Styled.Button type="submit">SALVAR</Styled.Button>
          </Styled.Form>
        ) : (
          <Styled.Form onSubmit={handleSubmit(onSubmit)}>
            <Styled.Frame>
              <Input
                placeholder="Nome"
                {...register('name')}
                error={errors.name as FieldError}
                style={{ minWidth: '65%' }}
                disabled={false}
              />
            </Styled.Frame>
            <Styled.Frame>
              <Input
                placeholder="CPF"
                {...register('cpf')}
                error={errors.cpf as FieldError}
                disabled={false}
              />
            </Styled.Frame>

            <Input
              placeholder="CEP"
              {...register('postal_code')}
              error={errors.postal_code as FieldError}
            />
            <Styled.Frame>
              <Input
                placeholder="UF"
                {...register('region_code')}
                style={{ width: '70px', flex: 'none' }}
                disabled={true}
              />
              <Input
                placeholder="Cidade"
                {...register('city')}
                error={errors.city as FieldError}
                disabled={true}
              />
            </Styled.Frame>
            <Input
              placeholder="Bairro"
              {...register('locality')}
              error={errors.locality as FieldError}
              disabled={isLocalityDisabled}
            />
            <Input
              placeholder="Rua"
              {...register('street')}
              error={errors.street as FieldError}
              disabled={isStreetDisabled}
            />
            <Styled.Frame>
              <Input
                placeholder="Número"
                {...register('number')}
                error={errors.number as FieldError}
              />
            </Styled.Frame>
            <Styled.Frame>
              <Input
                placeholder="Complemento"
                {...register('complement')}
                error={errors.complement as FieldError}
              />
            </Styled.Frame>
            <Styled.Frame>
              <Input
                placeholder="DDD"
                {...register('area')}
                error={errors.area as FieldError}
                style={{
                  width: '80px',
                }}
              />
              <Input
                placeholder="Telefone"
                {...register('phone_number')}
                error={errors.phone_number as FieldError}
              />
            </Styled.Frame>
            <Styled.Button type="submit">SALVAR</Styled.Button>
          </Styled.Form>
        )}
      </>
    );
  }
};

export default UserDataForm;
