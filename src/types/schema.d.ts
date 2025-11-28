/**
 * Auto-generated TypeScript types from database schema
 *
 * Type suffixes:
 * - (no suffix) / Select: Data as stored in database
 * - Insert: Data required for INSERT operations
 * - InsertUnchecked: Flexible INSERT (all fields optional)
 * - Update: Data for UPDATE operations (all fields optional)
 * - UpdateUnchecked: Flexible UPDATE (bypass relations)
 */

export interface PrismaMigrations {
  id: string;
  checksum: string;
  finished_at: Date | null;
  migration_name: string;
  logs: string | null;
  rolled_back_at: Date | null;
  started_at: Date;
  applied_steps_count: number;
}

export interface PrismaMigrationsInsert {
  id: string;
  checksum: string;
  finished_at?: Date | null;
  migration_name: string;
  logs?: string | null;
  rolled_back_at?: Date | null;
  started_at?: Date;
  applied_steps_count?: number;
}

export interface PrismaMigrationsInsertUnchecked {
  id?: string;
  checksum?: string;
  finished_at?: Date | null;
  migration_name?: string;
  logs?: string | null;
  rolled_back_at?: Date | null;
  started_at?: Date;
  applied_steps_count?: number;
}

export interface PrismaMigrationsUpdate {
  id?: string;
  checksum?: string;
  finished_at?: Date | null;
  migration_name?: string;
  logs?: string | null;
  rolled_back_at?: Date | null;
  started_at?: Date;
  applied_steps_count?: number;
}

export interface PrismaMigrationsUpdateUnchecked {
  id?: string;
  checksum?: string;
  finished_at?: Date | null;
  migration_name?: string;
  logs?: string | null;
  rolled_back_at?: Date | null;
  started_at?: Date;
  applied_steps_count?: number;
}

export interface BookingAvailabilitySchedules {
  id: string;
  providerId: string;
  dayOfWeek: number;
  startTime: any;
  endTime: any;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface BookingAvailabilitySchedulesInsert {
  id: string;
  providerId: string;
  dayOfWeek: number;
  startTime: any;
  endTime: any;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt: Date;
}

export interface BookingAvailabilitySchedulesInsertUnchecked {
  id?: string;
  providerId?: string;
  dayOfWeek?: number;
  startTime?: any;
  endTime?: any;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingAvailabilitySchedulesUpdate {
  id?: string;
  providerId?: string;
  dayOfWeek?: number;
  startTime?: any;
  endTime?: any;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingAvailabilitySchedulesUpdateUnchecked {
  id?: string;
  providerId?: string;
  dayOfWeek?: number;
  startTime?: any;
  endTime?: any;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingBlockedSlots {
  id: string;
  providerId: string;
  startDateTime: Date;
  endDateTime: Date;
  reason: string;
  isRecurring: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface BookingBlockedSlotsInsert {
  id: string;
  providerId: string;
  startDateTime: Date;
  endDateTime: Date;
  reason: string;
  isRecurring?: boolean;
  createdAt?: Date;
  updatedAt: Date;
}

export interface BookingBlockedSlotsInsertUnchecked {
  id?: string;
  providerId?: string;
  startDateTime?: Date;
  endDateTime?: Date;
  reason?: string;
  isRecurring?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingBlockedSlotsUpdate {
  id?: string;
  providerId?: string;
  startDateTime?: Date;
  endDateTime?: Date;
  reason?: string;
  isRecurring?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingBlockedSlotsUpdateUnchecked {
  id?: string;
  providerId?: string;
  startDateTime?: Date;
  endDateTime?: Date;
  reason?: string;
  isRecurring?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingChangeRequests {
  id: string;
  bookingId: string;
  newDateTimeStart: Date;
  newDateTimeEnd: Date;
  token: string;
  status: any;
  createdAt: Date;
  updatedAt: Date;
}

export interface BookingChangeRequestsInsert {
  id: string;
  bookingId: string;
  newDateTimeStart: Date;
  newDateTimeEnd: Date;
  token: string;
  status?: any;
  createdAt?: Date;
  updatedAt: Date;
}

export interface BookingChangeRequestsInsertUnchecked {
  id?: string;
  bookingId?: string;
  newDateTimeStart?: Date;
  newDateTimeEnd?: Date;
  token?: string;
  status?: any;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingChangeRequestsUpdate {
  id?: string;
  bookingId?: string;
  newDateTimeStart?: Date;
  newDateTimeEnd?: Date;
  token?: string;
  status?: any;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingChangeRequestsUpdateUnchecked {
  id?: string;
  bookingId?: string;
  newDateTimeStart?: Date;
  newDateTimeEnd?: Date;
  token?: string;
  status?: any;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingItems {
  id: string;
  bookingId: string;
  serviceId: string;
  servicePriceVariantId: string | null;
  price: number;
  duration: number;
  quantity: number;
  hasUpcharge: boolean;
  upchargeRate: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface BookingItemsInsert {
  id: string;
  bookingId: string;
  serviceId: string;
  servicePriceVariantId?: string | null;
  price: number;
  duration: number;
  quantity?: number;
  hasUpcharge?: boolean;
  upchargeRate?: number | null;
  createdAt?: Date;
  updatedAt: Date;
}

export interface BookingItemsInsertUnchecked {
  id?: string;
  bookingId?: string;
  serviceId?: string;
  servicePriceVariantId?: string | null;
  price?: number;
  duration?: number;
  quantity?: number;
  hasUpcharge?: boolean;
  upchargeRate?: number | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingItemsUpdate {
  id?: string;
  bookingId?: string;
  serviceId?: string;
  servicePriceVariantId?: string | null;
  price?: number;
  duration?: number;
  quantity?: number;
  hasUpcharge?: boolean;
  upchargeRate?: number | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingItemsUpdateUnchecked {
  id?: string;
  bookingId?: string;
  serviceId?: string;
  servicePriceVariantId?: string | null;
  price?: number;
  duration?: number;
  quantity?: number;
  hasUpcharge?: boolean;
  upchargeRate?: number | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingNotifications {
  id: string;
  providerId: string;
  bookingId: string;
  type: any;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface BookingNotificationsInsert {
  id: string;
  providerId: string;
  bookingId: string;
  type: any;
  title: string;
  message: string;
  isRead?: boolean;
  createdAt?: Date;
  updatedAt: Date;
}

export interface BookingNotificationsInsertUnchecked {
  id?: string;
  providerId?: string;
  bookingId?: string;
  type?: any;
  title?: string;
  message?: string;
  isRead?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingNotificationsUpdate {
  id?: string;
  providerId?: string;
  bookingId?: string;
  type?: any;
  title?: string;
  message?: string;
  isRead?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingNotificationsUpdateUnchecked {
  id?: string;
  providerId?: string;
  bookingId?: string;
  type?: any;
  title?: string;
  message?: string;
  isRead?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingPayments {
  id: string;
  bookingId: string | null;
  amount: number;
  platformFee: number;
  providerAmount: number;
  currency: string;
  status: string;
  paymentMethod: string;
  stripePaymentIntentId: string | null;
  stripeChargeId: string | null;
  stripeTransferId: string | null;
  metadata: any | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface BookingPaymentsInsert {
  id: string;
  bookingId?: string | null;
  amount: number;
  platformFee: number;
  providerAmount: number;
  currency?: string;
  status: string;
  paymentMethod: string;
  stripePaymentIntentId?: string | null;
  stripeChargeId?: string | null;
  stripeTransferId?: string | null;
  metadata?: any | null;
  createdAt?: Date;
  updatedAt: Date;
}

export interface BookingPaymentsInsertUnchecked {
  id?: string;
  bookingId?: string | null;
  amount?: number;
  platformFee?: number;
  providerAmount?: number;
  currency?: string;
  status?: string;
  paymentMethod?: string;
  stripePaymentIntentId?: string | null;
  stripeChargeId?: string | null;
  stripeTransferId?: string | null;
  metadata?: any | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingPaymentsUpdate {
  id?: string;
  bookingId?: string | null;
  amount?: number;
  platformFee?: number;
  providerAmount?: number;
  currency?: string;
  status?: string;
  paymentMethod?: string;
  stripePaymentIntentId?: string | null;
  stripeChargeId?: string | null;
  stripeTransferId?: string | null;
  metadata?: any | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingPaymentsUpdateUnchecked {
  id?: string;
  bookingId?: string | null;
  amount?: number;
  platformFee?: number;
  providerAmount?: number;
  currency?: string;
  status?: string;
  paymentMethod?: string;
  stripePaymentIntentId?: string | null;
  stripeChargeId?: string | null;
  stripeTransferId?: string | null;
  metadata?: any | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingPrestations {
  id: string;
  name: string;
  providerId: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
}

export interface BookingPrestationsInsert {
  id: string;
  name: string;
  providerId: string;
  createdAt?: Date;
  updatedAt: Date;
  isActive?: boolean;
}

export interface BookingPrestationsInsertUnchecked {
  id?: string;
  name?: string;
  providerId?: string;
  createdAt?: Date;
  updatedAt?: Date;
  isActive?: boolean;
}

export interface BookingPrestationsUpdate {
  id?: string;
  name?: string;
  providerId?: string;
  createdAt?: Date;
  updatedAt?: Date;
  isActive?: boolean;
}

export interface BookingPrestationsUpdateUnchecked {
  id?: string;
  name?: string;
  providerId?: string;
  createdAt?: Date;
  updatedAt?: Date;
  isActive?: boolean;
}

export interface BookingServicePhotos {
  id: string;
  url: string;
  fileId: string | null;
  isMain: boolean;
  bookingServiceId: string;
  createdAt: Date;
}

export interface BookingServicePhotosInsert {
  id: string;
  url: string;
  fileId?: string | null;
  isMain?: boolean;
  bookingServiceId: string;
  createdAt?: Date;
}

export interface BookingServicePhotosInsertUnchecked {
  id?: string;
  url?: string;
  fileId?: string | null;
  isMain?: boolean;
  bookingServiceId?: string;
  createdAt?: Date;
}

export interface BookingServicePhotosUpdate {
  id?: string;
  url?: string;
  fileId?: string | null;
  isMain?: boolean;
  bookingServiceId?: string;
  createdAt?: Date;
}

export interface BookingServicePhotosUpdateUnchecked {
  id?: string;
  url?: string;
  fileId?: string | null;
  isMain?: boolean;
  bookingServiceId?: string;
  createdAt?: Date;
}

export interface BookingServicePriceVariants {
  id: string;
  serviceId: string;
  name: string;
  description: string | null;
  price: number;
  duration: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface BookingServicePriceVariantsInsert {
  id: string;
  serviceId: string;
  name: string;
  description?: string | null;
  price: number;
  duration: number;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt: Date;
}

export interface BookingServicePriceVariantsInsertUnchecked {
  id?: string;
  serviceId?: string;
  name?: string;
  description?: string | null;
  price?: number;
  duration?: number;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingServicePriceVariantsUpdate {
  id?: string;
  serviceId?: string;
  name?: string;
  description?: string | null;
  price?: number;
  duration?: number;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingServicePriceVariantsUpdateUnchecked {
  id?: string;
  serviceId?: string;
  name?: string;
  description?: string | null;
  price?: number;
  duration?: number;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingServices {
  id: string;
  name: string;
  description: string | null;
  price: number;
  durationMinutes: number;
  subprestationId: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface BookingServicesInsert {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  durationMinutes: number;
  subprestationId: string;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt: Date;
}

export interface BookingServicesInsertUnchecked {
  id?: string;
  name?: string;
  description?: string | null;
  price?: number;
  durationMinutes?: number;
  subprestationId?: string;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingServicesUpdate {
  id?: string;
  name?: string;
  description?: string | null;
  price?: number;
  durationMinutes?: number;
  subprestationId?: string;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingServicesUpdateUnchecked {
  id?: string;
  name?: string;
  description?: string | null;
  price?: number;
  durationMinutes?: number;
  subprestationId?: string;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingSubprestations {
  id: string;
  name: string;
  prestationId: string;
  orderIndex: number;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
}

export interface BookingSubprestationsInsert {
  id: string;
  name: string;
  prestationId: string;
  orderIndex?: number;
  createdAt?: Date;
  updatedAt: Date;
  isActive?: boolean;
}

export interface BookingSubprestationsInsertUnchecked {
  id?: string;
  name?: string;
  prestationId?: string;
  orderIndex?: number;
  createdAt?: Date;
  updatedAt?: Date;
  isActive?: boolean;
}

export interface BookingSubprestationsUpdate {
  id?: string;
  name?: string;
  prestationId?: string;
  orderIndex?: number;
  createdAt?: Date;
  updatedAt?: Date;
  isActive?: boolean;
}

export interface BookingSubprestationsUpdateUnchecked {
  id?: string;
  name?: string;
  prestationId?: string;
  orderIndex?: number;
  createdAt?: Date;
  updatedAt?: Date;
  isActive?: boolean;
}

export interface Bookings {
  id: string;
  dateTimeStart: Date;
  dateTimeEnd: Date;
  code: string;
  clientId: string;
  providerId: string;
  data: any | null;
  comment: string | null;
  bookingPaymentId: string | null;
  isReminderSent: boolean;
  isFeedbackSent: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface BookingsInsert {
  id: string;
  dateTimeStart: Date;
  dateTimeEnd: Date;
  code: string;
  clientId: string;
  providerId: string;
  data?: any | null;
  comment?: string | null;
  bookingPaymentId?: string | null;
  isReminderSent?: boolean;
  isFeedbackSent?: boolean;
  createdAt?: Date;
  updatedAt: Date;
}

export interface BookingsInsertUnchecked {
  id?: string;
  dateTimeStart?: Date;
  dateTimeEnd?: Date;
  code?: string;
  clientId?: string;
  providerId?: string;
  data?: any | null;
  comment?: string | null;
  bookingPaymentId?: string | null;
  isReminderSent?: boolean;
  isFeedbackSent?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingsUpdate {
  id?: string;
  dateTimeStart?: Date;
  dateTimeEnd?: Date;
  code?: string;
  clientId?: string;
  providerId?: string;
  data?: any | null;
  comment?: string | null;
  bookingPaymentId?: string | null;
  isReminderSent?: boolean;
  isFeedbackSent?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BookingsUpdateUnchecked {
  id?: string;
  dateTimeStart?: Date;
  dateTimeEnd?: Date;
  code?: string;
  clientId?: string;
  providerId?: string;
  data?: any | null;
  comment?: string | null;
  bookingPaymentId?: string | null;
  isReminderSent?: boolean;
  isFeedbackSent?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ClientResetPasswordTokens {
  id: string;
  clientId: string;
  token: string;
  expiresAt: Date;
  isUsed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ClientResetPasswordTokensInsert {
  id: string;
  clientId: string;
  token: string;
  expiresAt: Date;
  isUsed?: boolean;
  createdAt?: Date;
  updatedAt: Date;
}

export interface ClientResetPasswordTokensInsertUnchecked {
  id?: string;
  clientId?: string;
  token?: string;
  expiresAt?: Date;
  isUsed?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ClientResetPasswordTokensUpdate {
  id?: string;
  clientId?: string;
  token?: string;
  expiresAt?: Date;
  isUsed?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ClientResetPasswordTokensUpdateUnchecked {
  id?: string;
  clientId?: string;
  token?: string;
  expiresAt?: Date;
  isUsed?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Clients {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  phone: string | null;
  address: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  isVerified: boolean;
  otpCode: string | null;
  otpExpiration: Date | null;
  password: string | null;
}

export interface ClientsInsert {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  phone?: string | null;
  address?: string | null;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt: Date;
  isVerified?: boolean;
  otpCode?: string | null;
  otpExpiration?: Date | null;
  password?: string | null;
}

export interface ClientsInsertUnchecked {
  id?: string;
  nom?: string;
  prenom?: string;
  email?: string;
  phone?: string | null;
  address?: string | null;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  isVerified?: boolean;
  otpCode?: string | null;
  otpExpiration?: Date | null;
  password?: string | null;
}

export interface ClientsUpdate {
  id?: string;
  nom?: string;
  prenom?: string;
  email?: string;
  phone?: string | null;
  address?: string | null;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  isVerified?: boolean;
  otpCode?: string | null;
  otpExpiration?: Date | null;
  password?: string | null;
}

export interface ClientsUpdateUnchecked {
  id?: string;
  nom?: string;
  prenom?: string;
  email?: string;
  phone?: string | null;
  address?: string | null;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  isVerified?: boolean;
  otpCode?: string | null;
  otpExpiration?: Date | null;
  password?: string | null;
}

export interface Feedbacks {
  id: string;
  title: string;
  message: string;
  category: any;
  priority: any;
  status: any;
  imageUrl: string | null;
  userAgent: string | null;
  pageUrl: string | null;
  providerId: string;
  providerType: any;
  createdAt: Date;
  updatedAt: Date;
}

export interface FeedbacksInsert {
  id: string;
  title: string;
  message: string;
  category?: any;
  priority?: any;
  status?: any;
  imageUrl?: string | null;
  userAgent?: string | null;
  pageUrl?: string | null;
  providerId: string;
  providerType: any;
  createdAt?: Date;
  updatedAt: Date;
}

export interface FeedbacksInsertUnchecked {
  id?: string;
  title?: string;
  message?: string;
  category?: any;
  priority?: any;
  status?: any;
  imageUrl?: string | null;
  userAgent?: string | null;
  pageUrl?: string | null;
  providerId?: string;
  providerType?: any;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface FeedbacksUpdate {
  id?: string;
  title?: string;
  message?: string;
  category?: any;
  priority?: any;
  status?: any;
  imageUrl?: string | null;
  userAgent?: string | null;
  pageUrl?: string | null;
  providerId?: string;
  providerType?: any;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface FeedbacksUpdateUnchecked {
  id?: string;
  title?: string;
  message?: string;
  category?: any;
  priority?: any;
  status?: any;
  imageUrl?: string | null;
  userAgent?: string | null;
  pageUrl?: string | null;
  providerId?: string;
  providerType?: any;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProviderPhotos {
  id: string;
  providerId: string;
  url: string;
  fileId: string | null;
  order: number | null;
  createdAt: Date;
}

export interface ProviderPhotosInsert {
  id: string;
  providerId: string;
  url: string;
  fileId?: string | null;
  order?: number | null;
  createdAt?: Date;
}

export interface ProviderPhotosInsertUnchecked {
  id?: string;
  providerId?: string;
  url?: string;
  fileId?: string | null;
  order?: number | null;
  createdAt?: Date;
}

export interface ProviderPhotosUpdate {
  id?: string;
  providerId?: string;
  url?: string;
  fileId?: string | null;
  order?: number | null;
  createdAt?: Date;
}

export interface ProviderPhotosUpdateUnchecked {
  id?: string;
  providerId?: string;
  url?: string;
  fileId?: string | null;
  order?: number | null;
  createdAt?: Date;
}

export interface ProviderResetPasswordTokens {
  id: string;
  providerId: string;
  token: string;
  expiresAt: Date;
  isUsed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProviderResetPasswordTokensInsert {
  id: string;
  providerId: string;
  token: string;
  expiresAt: Date;
  isUsed?: boolean;
  createdAt?: Date;
  updatedAt: Date;
}

export interface ProviderResetPasswordTokensInsertUnchecked {
  id?: string;
  providerId?: string;
  token?: string;
  expiresAt?: Date;
  isUsed?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProviderResetPasswordTokensUpdate {
  id?: string;
  providerId?: string;
  token?: string;
  expiresAt?: Date;
  isUsed?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProviderResetPasswordTokensUpdateUnchecked {
  id?: string;
  providerId?: string;
  token?: string;
  expiresAt?: Date;
  isUsed?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProviderTypes {
  id: string;
  code: string;
  label: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProviderTypesInsert {
  id: string;
  code: string;
  label: string;
  description?: string | null;
  createdAt?: Date;
  updatedAt: Date;
}

export interface ProviderTypesInsertUnchecked {
  id?: string;
  code?: string;
  label?: string;
  description?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProviderTypesUpdate {
  id?: string;
  code?: string;
  label?: string;
  description?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProviderTypesUpdateUnchecked {
  id?: string;
  code?: string;
  label?: string;
  description?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProviderWarnings {
  id: string;
  clientId: string;
  providerId: string;
  type: any;
  message: string;
  status: any;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProviderWarningsInsert {
  id: string;
  clientId: string;
  providerId: string;
  type: any;
  message: string;
  status?: any;
  createdAt?: Date;
  updatedAt: Date;
}

export interface ProviderWarningsInsertUnchecked {
  id?: string;
  clientId?: string;
  providerId?: string;
  type?: any;
  message?: string;
  status?: any;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProviderWarningsUpdate {
  id?: string;
  clientId?: string;
  providerId?: string;
  type?: any;
  message?: string;
  status?: any;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProviderWarningsUpdateUnchecked {
  id?: string;
  clientId?: string;
  providerId?: string;
  type?: any;
  message?: string;
  status?: any;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Providers {
  id: string;
  nom: string;
  password: string | null;
  email: string;
  phone: string | null;
  address: string | null;
  description: string | null;
  slug: string;
  requiresFullPayment: boolean;
  stripeAccountId: string | null;
  providerTypeId: string;
  type: any;
  createdAt: Date;
  updatedAt: Date;
  logo: string | null;
  logoFileId: string | null;
  addressVisibility: any;
  prestationMode: any;
}

export interface ProvidersInsert {
  id: string;
  nom: string;
  password?: string | null;
  email: string;
  phone?: string | null;
  address?: string | null;
  description?: string | null;
  slug: string;
  requiresFullPayment?: boolean;
  stripeAccountId?: string | null;
  providerTypeId: string;
  type?: any;
  createdAt?: Date;
  updatedAt: Date;
  logo?: string | null;
  logoFileId?: string | null;
  addressVisibility?: any;
  prestationMode?: any;
}

export interface ProvidersInsertUnchecked {
  id?: string;
  nom?: string;
  password?: string | null;
  email?: string;
  phone?: string | null;
  address?: string | null;
  description?: string | null;
  slug?: string;
  requiresFullPayment?: boolean;
  stripeAccountId?: string | null;
  providerTypeId?: string;
  type?: any;
  createdAt?: Date;
  updatedAt?: Date;
  logo?: string | null;
  logoFileId?: string | null;
  addressVisibility?: any;
  prestationMode?: any;
}

export interface ProvidersUpdate {
  id?: string;
  nom?: string;
  password?: string | null;
  email?: string;
  phone?: string | null;
  address?: string | null;
  description?: string | null;
  slug?: string;
  requiresFullPayment?: boolean;
  stripeAccountId?: string | null;
  providerTypeId?: string;
  type?: any;
  createdAt?: Date;
  updatedAt?: Date;
  logo?: string | null;
  logoFileId?: string | null;
  addressVisibility?: any;
  prestationMode?: any;
}

export interface ProvidersUpdateUnchecked {
  id?: string;
  nom?: string;
  password?: string | null;
  email?: string;
  phone?: string | null;
  address?: string | null;
  description?: string | null;
  slug?: string;
  requiresFullPayment?: boolean;
  stripeAccountId?: string | null;
  providerTypeId?: string;
  type?: any;
  createdAt?: Date;
  updatedAt?: Date;
  logo?: string | null;
  logoFileId?: string | null;
  addressVisibility?: any;
  prestationMode?: any;
}

