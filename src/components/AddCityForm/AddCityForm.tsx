'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addCity } from '@/store/citiesSlice';
import { Input, Button, Form } from 'antd';
import styles from './AddCityForm.module.scss';
import { SearchOutlined, PlusOutlined } from '@ant-design/icons';

export default function AddCityForm() {
  const [value, setValue] = useState('');
  const dispatch = useDispatch();

  const onSubmit = () => {
    const name = value.trim();
    if (name) {
      dispatch(addCity(name));
      setValue('');
    }
  };

  return (
    <div className={styles.formContainer}>
      <Form onFinish={onSubmit} className={styles.form}>
        <Form.Item className={styles.inputItem}>
          <Input
            placeholder="Додати місто (напр. Kyiv)"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            prefix={<SearchOutlined className={styles.inputIcon} />}
            className={styles.input}
            size="large"
          />
        </Form.Item>
        <Form.Item className={styles.buttonItem}>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            className={styles.submitButton}
            icon={<PlusOutlined size={16} />}
          >
            Додати
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}