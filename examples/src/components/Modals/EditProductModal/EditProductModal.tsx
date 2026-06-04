/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react';
import { FieldError, useForm } from 'react-hook-form';
import productSchema from '../../../zodSchemas/productDataFormSchema';
import * as Styled from './EditProductModal.styles'; // Adjust imports according to your project
import { zodResolver } from '@hookform/resolvers/zod';
import { Modal } from '../Modal/Modal';
import { Input } from '../../Input/Input';
import { Product, Stock } from '../../../types/productTypes';
import Carousel from '../../Carousel/Carousel';
import { ReactComponent as CloseCircle } from '../../../assets/icons/CloseCircle.svg';
import { useAuth } from '../../../context/auth/AuthProvider';
import { updateProduct } from '../../../services/products/updateProuductService';
import { BigInput } from '../../Input/BigInput';
import { ErrorMessage } from '../../Input/Input.styles';
import { FormStock, FormValues } from '../../../types/formTypes';

interface EditProductProps {
  product: Product;
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
  refetch: () => void;
}

export const EditProductModal: React.FC<EditProductProps> = ({
  product,
  showModal,
  setShowModal,
  refetch,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(productSchema),
    mode: 'onBlur',
    reValidateMode: 'onBlur',
  });

  const [newImages, setNewImages] = useState<File[]>([]);
  const [imagesToRemove, setImagesToRemove] = useState<string[]>([]);
  const { idToken } = useAuth();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const filesArray = Array.from(event.target.files);
      setNewImages((prev) => [...prev, ...filesArray]);
    }
  };
  const divRef = React.useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (showModal && product) {
      reset({
        name: product.name,
        price: product.price.toFixed(2),
        description: product.description,
        category: product.category,
        stock: Object.keys(product.stock).reduce((acc, key) => {
          acc[key as keyof Stock] =
            product.stock[key as keyof Stock]?.toString() ?? '';
          return acc;
        }, {} as FormStock),
        shipment: {
          width: product.shipment.width.toString(),
          length: product.shipment.length.toString(),
          height: product.shipment.height.toString(),
          weight: product.shipment.weight.toFixed(2),
        },
      });
    }
  }, [showModal, product]);

  const watchedStock = watch('stock', product.stock as FormStock);

  useEffect(() => {
    const hasValidStock = Object.values(watchedStock).some(
      (value) => Number(value) > 0
    );
    if (hasValidStock) {
      clearErrors('stock');
    } else
      setError('stock', {
        type: 'manual',
        message:
          'Pelo menos um tamanho deve ter um valor numerico inteiro maior que 0.',
      });
  }, [JSON.stringify(watchedStock)]);

  const sizes: Array<keyof FormStock> = [
    'XP',
    'P',
    'M',
    'G',
    'GG',
    'XG',
    'XGG',
  ];
  const stockInputs = sizes.map((size) => (
    <div key={size}>
      <Input
        label={size}
        type="number"
        {...register(`stock.${size}` as any)}
        placeholder={`0`}
        error={
          (errors.stock?.[size as keyof Stock] as FieldError) || !!errors.stock
        }
      />
    </div>
  ));

  const onSubmit = async (data: any) => {
    if (errors.stock) {
      divRef.current?.scrollBy({ behavior: 'smooth' });
      return;
    }
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('price', data.price);
    formData.append('description', data.description);
    formData.append('category', data.category);
    let isvalidStock = false;
    const cleanedStock = Object.entries(data.stock).reduce(
      (acc, [key, value]) => {
        const numericValue = Number(value);
        if (numericValue > 0) {
          isvalidStock = true;
          acc[key as keyof Stock] = numericValue;
        }
        return acc;
      },
      {} as Stock
    );

    if (!isvalidStock) {
      setError('stock', {
        type: 'manual',
        message:
          'Pelo menos um tamanho deve ter um valor numerico inteiro maior que 0.',
      });
      return;
    }

    formData.append('stock', JSON.stringify(cleanedStock));
    newImages.forEach((file) => {
      formData.append('imageFiles', file);
    });
    if (imagesToRemove && imagesToRemove.length > 0) {
      formData.append('imagesToRemove', JSON.stringify(imagesToRemove));
    }
    const shipment = {
      width: data.shipment.width,
      length: data.shipment.length,
      height: data.shipment.height,
      weight: data.shipment.weight,
    };
    formData.append('shipment', JSON.stringify(shipment));
    const token = idToken ?? '';

    try {
      await updateProduct(product.id, token, formData);
      setShowModal(false);
      refetch();
    } catch (error) {
      alert('Erro ao atualizar produto');
      throw new Error('Erro ao atualizar produto');
    }
  };

  return (
    <Modal
      showModal={showModal}
      header={
        <>
          <Styled.CloseButton onClick={() => setShowModal(false)}>
            <CloseCircle />
          </Styled.CloseButton>
          <h1>EDITAR PRODUTO</h1>
        </>
      }
    >
      <Styled.Form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Input
          label="NOME"
          placeholder="Ex: Legging de algodão preta"
          {...register('name')}
          error={errors.name as FieldError}
        />
        <Input
          label="PREÇO"
          type="number"
          placeholder="Ex: 99.99"
          {...register('price')}
          error={errors.price as FieldError}
        />
        <BigInput
          label="DESCRIÇÃO"
          placeholder="Ex: Legging excelente para prática de yoga e pilates. Feita com algodão 100% natural."
          {...register('description')}
          error={errors.description as FieldError}
        />
        <Input
          label="CATEGORIA"
          placeholder="Ex: Roupas"
          {...register('category')}
          error={errors.category as FieldError}
        />
        <Styled.Frame
          style={{ flexDirection: 'column', gap: '0', width: '100%' }}
        >
          <Styled.Frame style={{ padding: '10px 0' }}>ESTOQUE</Styled.Frame>
          <Styled.Stock>{stockInputs}</Styled.Stock>
          {errors.stock && (
            <Styled.Frame ref={divRef}>
              <ErrorMessage>{errors.stock.message}</ErrorMessage>
            </Styled.Frame>
          )}
        </Styled.Frame>
        <Styled.SizeWeight>
          <Input
            label="LARGURA(CM)"
            type="number"
            placeholder="Ex: 10"
            {...register('shipment.width')}
            error={errors.shipment?.width as FieldError}
          />
          <Input
            label="COMPRIMENTO(CM)"
            type="number"
            placeholder="Ex: 10"
            {...register('shipment.length')}
            error={errors.shipment?.length as FieldError}
          />
          <Input
            label="ALTURA(CM)"
            type="number"
            placeholder="Ex: 10"
            {...register('shipment.height')}
            error={errors.shipment?.height as FieldError}
          />
          <Input
            label="PESO(KG)"
            type="number"
            placeholder="Ex: 0.5"
            {...register('shipment.weight')}
            error={errors.shipment?.weight as FieldError}
          />
        </Styled.SizeWeight>
        <Carousel
          imagePaths={product.imagePaths || []} // Use product.imagePaths for existing images
          newImages={newImages}
          enableDelete={true}
          isOnModal={true}
          handleFileChange={handleFileChange}
          setImagesToRemove={setImagesToRemove}
          setNewImages={setNewImages}
        />
        <Styled.Button type="submit">SALVAR</Styled.Button>
      </Styled.Form>
    </Modal>
  );
};
