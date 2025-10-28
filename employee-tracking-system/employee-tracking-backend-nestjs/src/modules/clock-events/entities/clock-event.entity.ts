import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Employee } from '../../employees/entities/employee.entity';
import { Geofence } from '../../geofences/entities/geofence.entity';

export enum ClockEventType {
  CLOCK_IN = 'clock_in',
  CLOCK_OUT = 'clock_out',
}

export enum ClockEventStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

@Entity('clock_events')
export class ClockEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'employee_id' })
  employeeId: number;

  @ManyToOne(() => Employee, (employee) => employee.clockEvents)
  @JoinColumn({ name: 'employee_id' })
  employee: Employee;

  @Column({
    type: 'enum',
    enum: ClockEventType,
  })
  type: ClockEventType;

  @Column({ type: 'timestamp with time zone' })
  timestamp: Date;

  @Column({ type: 'float', nullable: true })
  latitude: number;

  @Column({ type: 'float', nullable: true })
  longitude: number;

  @Column({ type: 'geography', spatialFeatureType: 'Point', srid: 4326, nullable: true })
  location: string; // Stored as WKT: POINT(longitude latitude)

  @Column({ name: 'gps_accuracy', type: 'float', nullable: true })
  gpsAccuracy: number; // in meters

  @Column({ name: 'geofence_id', nullable: true })
  geofenceId: number;

  @ManyToOne(() => Geofence, { nullable: true })
  @JoinColumn({ name: 'geofence_id' })
  geofence: Geofence;

  @Column({ name: 'is_within_geofence', default: false })
  isWithinGeofence: boolean;

  @Column({ name: 'is_auto', default: false })
  isAuto: boolean; // Auto clock-out

  @Column({
    type: 'enum',
    enum: ClockEventStatus,
    default: ClockEventStatus.APPROVED,
  })
  status: ClockEventStatus;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @Column({ name: 'paired_event_id', nullable: true })
  pairedEventId: number; // Links clock-in to clock-out

  @ManyToOne(() => ClockEvent, { nullable: true })
  @JoinColumn({ name: 'paired_event_id' })
  pairedEvent: ClockEvent;

  @Column({ type: 'interval', nullable: true })
  duration: string; // Duration between clock-in and clock-out

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
