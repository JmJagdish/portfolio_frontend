import api from "@/lib/api";

export interface Admin {
  _id: string;
  name: string;
  dob: string;
  email: string;
  mobile: string;
  profileImage: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface RegisterAdminPayload {
  name: string;
  dob: string;
  email: string;
  mobile: string;
  password: string;
  profileImage?: File;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  admin: Admin;
  token: string;
}

/* ===========================
   Register
=========================== */

export const registerAdmin = async (admin: RegisterAdminPayload) => {
  const formData = new FormData();
  formData.append("name", admin.name);
  formData.append("dob", admin.dob);
  formData.append("email", admin.email);
  formData.append("mobile", admin.mobile);
  formData.append("password", admin.password);
  if (admin.profileImage) formData.append("profileImage", admin.profileImage);

  // Let Axios set the multipart boundary; setting Content-Type manually can cause
  // servers to receive an unreadable form payload.
  const { data } = await api.post<{ data: AuthResponse }>("/api/admin/register", formData);

  return data;
};

/* ===========================
   Login
=========================== */

export const loginAdmin = async (credentials: LoginPayload) => {
  const { data } = await api.post<{ data: AuthResponse }>(
    "/api/admin/login",
    credentials,
  );

  return data.data;
};

/* ===========================
   Get All Admins
=========================== */

export const getAdmins = async () => {
  const { data } = await api.get<{ data: Admin[] }>("/api/admin");

  return data;
};

/* ===========================
   Get Single Admin
=========================== */

export const getAdmin = async (id: string) => {
  const { data } = await api.get<{ data: Admin }>(`/api/admin/${id}`);

  return data;
};

/* ===========================
   Update Admin
=========================== */

export const updateAdmin = async (
  id: string,
  admin: Partial<RegisterAdminPayload>,
) => {
  const { data } = await api.put<{ data: Admin }>(`/api/admin/${id}`, admin);

  return data;
};

/* ===========================
   Patch Admin
=========================== */

export const patchAdmin = async (
  id: string,
  admin: Partial<RegisterAdminPayload>,
) => {
  const { data } = await api.patch<{ data: Admin }>(`/api/admin/${id}`, admin);

  return data;
};

/* ===========================
   Delete Admin
=========================== */

export const deleteAdmin = async (id: string) => {
  await api.delete(`/api/admin/${id}`);
};

/* ===========================
   Change Password
=========================== */

export const changePassword = async (
  id: string,
  currentPassword: string,
  newPassword: string,
) => {
  const { data } = await api.patch(`/api/admin/${id}/change-password`, {
    currentPassword,
    newPassword,
  });

  return data;
};
